import { useState, useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkBreaks from 'remark-breaks'
import '../styles/pawbot.css'
import { getInquiries, inquiryClientKey, markInquiriesNotified, subscribeToInquiries } from '../utils/inquiryStore.js'
import { streamChatMessage, extractPetProfile } from '../services/pawbotService.js'
import PaymentProofModal from './PaymentProofModal.jsx'

// GAP FIX: the typing indicator used to be just 3 bouncing dots with no
// content -- real progress events from /chat/stream now drive this label
// live (see sendToChat's onProgress below); this fixed rotation is only the
// fallback for however long it takes the FIRST real progress event to
// arrive (or the rare case none do at all), so there's never a dead silent
// gap before streaming kicks in. Never names an AI provider/model -- same
// discipline the agent layer's own progress text follows.
const THINKING_FALLBACK_PHRASES = ['PawBot is thinking…', 'Checking that for you…', 'Just a moment…']

// GAP FIX: Capstone-AI's `reply` text is genuine Markdown (bold, lists,
// occasionally GFM tables) by design -- confirmed live, a reply containing
// "**pa-1**" rendered as literal asterisks since nothing ever parsed it.
// Restricted to the safe subset actually used (bold/italic/lists/tables/
// links/paragraphs/line breaks/inline code) -- react-markdown never passes
// through raw HTML by default, so this is belt-and-suspenders, not the only
// guard. Links open in a new tab without handing the destination page an
// opener reference.
const MARKDOWN_ALLOWED_ELEMENTS = [
  'p', 'strong', 'em', 'del', 'code', 'br',
  'ul', 'ol', 'li',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
  'a',
]
// Exported for its own isolated render test (PawBotWidget.test.jsx) --
// everything else here needs a live/mocked chat turn to reach.
export function ChatText({ text }) {
  if (!text) return null
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkBreaks]}
      allowedElements={MARKDOWN_ALLOWED_ELEMENTS}
      components={{
        a: ({ node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />,
        // GAP FIX: a table's intrinsic content width (e.g. a full UUID
        // forcing a wide column) ignores the bubble's own overflow-wrap --
        // this used to blow straight past the chat widget's width with no
        // way to read the cut-off columns short of scrolling the whole
        // page. Wrapping it gives it its own contained horizontal scroll.
        table: ({ node, ...props }) => (
          <div className="pawbot-table-scroll"><table {...props} /></div>
        ),
      }}
    >
      {text}
    </ReactMarkdown>
  )
}

// GAP FIX: this used to be a local keyword matcher (ANSWERS/KEYWORD_ANSWERS)
// with no real backend at all -- anything it couldn't match just got
// forwarded to Frontdesk's local inquiry queue. Real POST /chat (Capstone-
// AI agent layer, a separate service from the main Gateway, confirmed live
// with real CORS + the documented {status, reply, interrupt} shape) is now
// wired in, plus POST /extract/pet-profile for the document/photo pet-
// profile extraction flow. The three interrupt types each need their own
// real UI (new, per the agent-layer dev's own spec -- not optional
// renderings): confirmation needs real Confirm/Cancel buttons (not typed
// yes/no), extraction_review needs an editable field form, and the
// extraction flow itself needs a real file picker. The Front-Desk-reply-
// delivery feature is untouched; the old suggested-questions pills were
// removed, and that same pill/button pattern is now reused below for a
// clarification interrupt's `options` (see handleChatResult).

// Fired (e.g. by a notification click) to open the chat
export const OPEN_PAWBOT_EVENT = 'pawsitive:open-pawbot'

// GAP FIX: a chat-triggered mutation (the agent books a service, cancels/
// reschedules one, creates/updates a pet, etc.) left every other already-
// open screen reading its own stale fetch -- confirmed live, a booking
// made through chat with a real booking_id/price/deadline still showed
// "No bookings found" on an already-open Bookings page until a manual
// reload, even though the backend already had the real data the instant
// the bot confirmed success. This widget has no way to know which specific
// resource changed (the real /chat response is just {status, reply,
// interrupt}, no structured "what changed" field), so rather than guess
// per-flow, this fires once whenever a turn genuinely completes (every
// `else` branch below -- a plain reply, or any interrupt chain resuming to
// completion), and App.jsx listens once and refreshes everything a chat
// action could plausibly have touched. Same one-central-place reasoning as
// OPEN_PAWBOT_EVENT above, just in the other direction.
export const PAWBOT_DATA_CHANGED_EVENT = 'pawsitive:pawbot-data-changed'

const genThreadId = () => `pawbot-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

// Visitors who aren't signed in get a few free questions (marketing teaser),
// then PawBot asks them to sign in / sign up to keep chatting. Counted per
// browser. (Frontend-only limit -- the chat endpoint itself doesn't enforce it.)
export const GUEST_PROMPT_LIMIT = 3
const GUEST_PROMPTS_KEY = 'pawbot_guest_prompts'
const readGuestPrompts = () => {
  try { return Number(localStorage.getItem(GUEST_PROMPTS_KEY)) || 0 } catch { return 0 }
}
const writeGuestPrompts = (n) => {
  try { localStorage.setItem(GUEST_PROMPTS_KEY, String(n)) } catch { /* storage blocked: limit holds for this page only */ }
}
const GUEST_LIMIT_TEXT = `You've used your ${GUEST_PROMPT_LIMIT} free questions. Sign in or create an account to keep chatting with PawBot — it can also help you book, track your pet and check your orders.`

export default function PawBotWidget({ userName, userEmail, token, role, onRequireAuth }) {
  const isGuest = !token && !role
  const [guestPrompts, setGuestPrompts] = useState(readGuestPrompts)
  const guestLimitReached = isGuest && guestPrompts >= GUEST_PROMPT_LIMIT
  const displayName = userName && userName.trim() ? userName.trim() : 'Pawrent'
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { sender: 'bot', text: `Good Day, ${displayName}!` },
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  // Shown in the typing indicator while sending -- real progress event text
  // once /chat/stream starts emitting any, the fallback rotation otherwise.
  const [thinkingLabel, setThinkingLabel] = useState(THINKING_FALLBACK_PHRASES[0])
  const thinkingRotationRef = useRef(null)
  // The current paused turn, if any -- { type: 'confirmation'|'clarification'|'extraction_review'|'payment_proof_prompt', ... }
  const [pendingInterrupt, setPendingInterrupt] = useState(null)
  // GAP FIX: no way to upload payment proof through chat at all -- the one
  // file picker here was hardcoded to pet-profile extraction. Unlike that
  // flow, proof upload needs no OCR/LLM interpretation at all, so the fix is
  // to open the SAME real PaymentProofModal.jsx the booking/order UI already
  // uses (pre-filled with the reference the agent already resolved from the
  // conversation) rather than routing image bytes through the agent layer
  // for no reason. { referenceType: 'booking'|'order', referenceId } or null.
  // Interrupt shape (type: 'payment_proof_prompt', reference_type,
  // reference_id, message) proposed to match the existing interrupt
  // family's own convention -- pending confirmation from the agent-layer
  // side, not yet live.
  const [paymentProofPrompt, setPaymentProofPrompt] = useState(null)
  const bodyRef = useRef(null)
  const threadIdRef = useRef(genThreadId())
  const fileInputRef = useRef(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 0) {
        return [{ sender: 'bot', text: `Good Day, ${displayName}!` }]
      }
      const first = prev[0]
      if (first.sender === 'bot' && !first.kind) {
        return [{ ...first, text: `Good Day, ${displayName}!` }, ...prev.slice(1)]
      }
      return prev
    })
  }, [displayName])

  // Once a guest's last free question has been answered, show the sign-in prompt
  useEffect(() => {
    if (!guestLimitReached || sending) return
    setMessages((prev) => (prev[prev.length - 1]?.kind === 'auth' || prev[prev.length - 1]?.sender !== 'bot'
      ? prev
      : [...prev, { sender: 'bot', kind: 'auth', text: GUEST_LIMIT_TEXT }]))
  }, [guestLimitReached, sending])

  // Keep the newest message in view -- sending is in the deps too so the
  // typing indicator (rendered off sending, not part of messages) scrolls
  // into view the moment it appears.
  useEffect(() => {
    if (open && bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [messages, open, sending])

  // Frontdesk replies to this client's forwarded questions, shown in the chat
  // as a conversation (their question, then Frontdesk's answer) -- like a
  // shop's customer-service chat. shownReplyIds keeps each one from repeating.
  const shownReplyIds = useRef(new Set())
  const showReplies = (includeDelivered) => {
    const clientKey = inquiryClientKey(displayName, userEmail)
    const replies = getInquiries().filter((inq) => (
      inq.clientKey === clientKey && inq.status === 'answered'
      && !shownReplyIds.current.has(inq.id)
      && (includeDelivered || !inq.clientNotified)
    ))
    if (!replies.length) return
    replies.forEach((inq) => shownReplyIds.current.add(inq.id))
    setMessages((prev) => [
      ...prev,
      ...replies.flatMap((inq) => [
        { sender: 'user', text: inq.text },
        { sender: 'bot', text: `Frontdesk: ${inq.reply}` },
      ]),
    ])
    markInquiriesNotified(replies.filter((inq) => !inq.clientNotified).map((inq) => inq.id))
  }
  useEffect(() => {
    if (!open) return undefined
    showReplies(false)
    return subscribeToInquiries(() => showReplies(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, displayName, userEmail])

  // Clicking a "Frontdesk replied" notification opens this chat on that
  // conversation, even if the reply was already delivered earlier
  useEffect(() => {
    const openFromNotification = () => {
      setOpen(true)
      showReplies(true)
    }
    window.addEventListener(OPEN_PAWBOT_EVENT, openFromNotification)
    return () => window.removeEventListener(OPEN_PAWBOT_EVENT, openFromNotification)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayName, userEmail])

  const toggle = () => setOpen((prev) => !prev)

  // Shared handler for whatever the real /chat response says to do next.
  const handleChatResult = (result) => {
    if (result?.status === 'awaiting_input' && result.interrupt) {
      const interrupt = result.interrupt
      setPendingInterrupt(interrupt)
      if (interrupt.type === 'confirmation') {
        setMessages((prev) => [...prev, { sender: 'bot', kind: 'confirm', text: interrupt.message }])
      } else if (interrupt.type === 'clarification') {
        // options is present only for a closed, small set of real valid
        // values (confirmed real by the model, never invented) -- absent
        // (not []) for anything open-ended, so truthy is a safe check.
        setMessages((prev) => [...prev, { sender: 'bot', text: interrupt.question, options: interrupt.options || null }])
      } else if (interrupt.type === 'extraction_review') {
        setMessages((prev) => [...prev, { sender: 'bot', kind: 'extraction', fields: interrupt.extracted_fields || {} }])
      } else if (interrupt.type === 'payment_proof_prompt') {
        setPaymentProofPrompt({ referenceType: interrupt.reference_type, referenceId: interrupt.reference_id })
        setMessages((prev) => [...prev, { sender: 'bot', text: interrupt.message || 'Sure — go ahead and upload your payment proof below.' }])
      }
    } else {
      setPendingInterrupt(null)
      setMessages((prev) => [...prev, { sender: 'bot', text: result?.reply || "Sorry, I couldn't process that." }])
      window.dispatchEvent(new CustomEvent(PAWBOT_DATA_CHANGED_EVENT))
    }
  }

  const startThinkingFallback = () => {
    let i = 0
    setThinkingLabel(THINKING_FALLBACK_PHRASES[0])
    thinkingRotationRef.current = setInterval(() => {
      i = (i + 1) % THINKING_FALLBACK_PHRASES.length
      setThinkingLabel(THINKING_FALLBACK_PHRASES[i])
    }, 2500)
  }
  const stopThinkingFallback = () => {
    if (thinkingRotationRef.current) {
      clearInterval(thinkingRotationRef.current)
      thinkingRotationRef.current = null
    }
  }
  useEffect(() => () => stopThinkingFallback(), [])

  const sendToChat = async ({ message, resume }) => {
    setSending(true)
    startThinkingFallback()
    try {
      // GAP FIX: /chat/stream (purely additive, same auth/body/final shape
      // as /chat -- confirmed live) now drives this label with the real
      // progress text as each one arrives, in place of the fixed rotation.
      const result = await streamChatMessage({ token, role, thread_id: threadIdRef.current, message, resume }, (progressMessage) => {
        stopThinkingFallback()
        setThinkingLabel(progressMessage)
      })
      handleChatResult(result)
    } catch {
      // Covers both a network failure and a real mid-turn {type: "error"}
      // event from the stream -- either way the user must never be left
      // stuck on "thinking…" forever.
      setMessages((prev) => [...prev, { sender: 'bot', text: "Sorry, I'm having trouble connecting right now. Please try again in a moment." }])
    } finally {
      stopThinkingFallback()
      setSending(false)
    }
  }

  const handleSend = () => {
    const text = input.trim()
    if (!text || sending) return
    if (guestLimitReached) {
      setMessages((prev) => (prev[prev.length - 1]?.kind === 'auth' ? prev : [...prev, { sender: 'bot', kind: 'auth', text: GUEST_LIMIT_TEXT }]))
      return
    }
    setInput('')
    setMessages((prev) => [...prev, { sender: 'user', text }])
    if (isGuest) {
      const used = guestPrompts + 1
      setGuestPrompts(used)
      writeGuestPrompts(used)
    }
    // A clarification interrupt's free-text reply goes back as resume.answer
    // on the same thread, not as a new top-level message.
    if (pendingInterrupt?.type === 'clarification') {
      sendToChat({ resume: { answer: text } })
    } else {
      sendToChat({ message: text })
    }
  }

  // GAP FIX: this used to fire handleSend() on every Enter, Shift held or
  // not -- Shift+Enter is supposed to insert a line break (now possible at
  // all since the input below is a real textarea), not send early.
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  // Grows the textarea with its content (reset-then-measure is the
  // standard way to also shrink back down, e.g. after Send clears input).
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }, [input])

  // Clicking a clarification option sends the exact same resume shape as
  // typing the answer by hand -- the resume contract is unchanged, this is
  // just a faster way to send it.
  const handleOptionPick = (label) => {
    if (sending) return
    setMessages((prev) => [...prev, { sender: 'user', text: label }])
    sendToChat({ resume: { answer: label } })
  }

  const handleConfirm = (confirmed) => {
    if (sending) return
    setMessages((prev) => [...prev, { sender: 'user', text: confirmed ? 'Confirm' : 'Cancel' }])
    sendToChat({ resume: { confirmed } })
  }

  const handleExtractionSubmit = (fields) => {
    if (sending) return
    setMessages((prev) => [...prev, { sender: 'user', text: 'Use this information' }])
    sendToChat({ resume: { reviewed_fields: fields } })
  }

  // Real upload already happened inside PaymentProofModal (POST
  // /payments/proof) by the time this fires -- this just resumes the paused
  // chat turn so the agent can acknowledge it, same as every other interrupt
  // type resuming with its own result shape.
  const handlePaymentProofUploaded = () => {
    setPaymentProofPrompt(null)
    setMessages((prev) => [...prev, { sender: 'user', text: 'Uploaded my payment proof' }])
    sendToChat({ resume: { uploaded: true } })
  }

  const handlePaymentProofModalClose = () => setPaymentProofPrompt(null)

  // Shared by the 📎 file picker and a pasted image alike -- one real
  // upload path, not two parallel ones. GAP FIX: this follow-up message
  // used to be the bare literal "create this pet from the extraction",
  // with no extraction_id anywhere in it -- the agent layer's own
  // create_pet_from_extraction_tool already accepts an explicit
  // extraction_id argument and its docstring already tells the model to
  // pass one "if a prior tool result/message in this exact conversation
  // genuinely already named one" (confirmed in Capstone-AI's
  // app/graph/graph.py), but nothing in the real flow ever named one, so
  // the model always called it bare and the backend fell back to
  // "most recent upload for this token" (app/extraction/store.py). That
  // fallback is only correct because this call chain follows the upload
  // immediately with no other upload able to land in between -- naming
  // the real id here, now that there's a real one in hand, removes that
  // assumption entirely rather than just relying on it.
  const processUploadedFile = async (file) => {
    if (!file || sending) return
    setMessages((prev) => [...prev, { sender: 'user', text: `📎 ${file.name}` }])
    setSending(true)
    startThinkingFallback()
    try {
      const extractRes = await extractPetProfile({ token, file })
      if (!extractRes?.extracted) {
        setMessages((prev) => [...prev, { sender: 'bot', text: "Sorry, I couldn't read that file. Please try a clearer PDF, Word document, or photo." }])
        return
      }
      // Per the agent-layer's own documented usage: follow an extraction
      // with a normal chat message to drive the review+confirm turn --
      // streamed the same way sendToChat does, for the same live progress
      // label instead of a second, silent code path.
      const message = extractRes.extraction_id
        ? `create this pet from the extraction (extraction_id: ${extractRes.extraction_id})`
        : 'create this pet from the extraction'
      const result = await streamChatMessage({ token, role, thread_id: threadIdRef.current, message }, (progressMessage) => {
        stopThinkingFallback()
        setThinkingLabel(progressMessage)
      })
      handleChatResult(result)
    } catch {
      setMessages((prev) => [...prev, { sender: 'bot', text: "Sorry, I'm having trouble reading that file right now. Please try again in a moment." }])
    } finally {
      stopThinkingFallback()
      setSending(false)
    }
  }

  const handleFilePicked = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    processUploadedFile(file)
  }

  // GAP FIX: pasting an image into the plain <textarea> was a silent
  // no-op -- browsers don't render clipboard image bytes as text, so
  // Ctrl+V with an image on the clipboard did nothing visible (or, if the
  // clipboard also carried stray filename/alt text, that landed as a
  // nonsense message instead). Found via real manual QA on this
  // component. Routes the pasted File through the exact same upload path
  // as the 📎 button -- not a second, parallel flow.
  const handlePaste = (e) => {
    const items = Array.from(e.clipboardData?.items || [])
    const imageItem = items.find((item) => item.type?.startsWith('image/'))
    if (!imageItem) return
    const file = imageItem.getAsFile()
    if (!file) return
    e.preventDefault()
    processUploadedFile(file)
  }

  return (
    <>
      <button
        className="pawbot-fab"
        onClick={toggle}
        aria-label="Ask our PawBot"
        title="Ask our PawBot"
      >
        <img src="/pawbot.png" alt="PawBot" className="pawbot-icon" />
        <span className="pawbot-label">
          Any Questions?
          <br />
          Ask our PawBot!
        </span>
      </button>

      {open && (
        <div className="pawbot-chat" role="dialog" aria-modal="true">
          <div className="pawbot-chat-header">
            <img src="/pawbot.png" alt="PawBot" className="pawbot-header-icon" />
            <div className="pawbot-header-text">
              <span>Hey there, {displayName}!</span>
              <span>What can I do for you today?</span>
            </div>
          </div>

          <div className="pawbot-chat-body" ref={bodyRef}>
            {messages.map((msg, index) => (
              <div key={index} className={`pawbot-message-row pawbot-message-row-${msg.sender}`}>
                {msg.sender === 'bot' && (
                  <img src="/pawbot.png" alt="PawBot" className="pawbot-message-avatar" />
                )}
                <div className={`pawbot-bubble pawbot-bubble-${msg.sender}`}>
                  <ChatText text={msg.text} />
                  {msg.kind === 'auth' && (
                    <div className="pawbot-interrupt-actions">
                      <button type="button" className="pawbot-btn pawbot-btn--confirm" onClick={() => onRequireAuth?.('login')}>Sign In</button>
                      <button type="button" className="pawbot-btn pawbot-btn--cancel" onClick={() => onRequireAuth?.('signup')}>Sign Up</button>
                    </div>
                  )}
                  {msg.kind === 'confirm' && index === messages.length - 1 && (
                    <div className="pawbot-interrupt-actions">
                      <button type="button" className="pawbot-btn pawbot-btn--confirm" disabled={sending} onClick={() => handleConfirm(true)}>Confirm</button>
                      <button type="button" className="pawbot-btn pawbot-btn--cancel" disabled={sending} onClick={() => handleConfirm(false)}>Cancel</button>
                    </div>
                  )}
                  {msg.kind === 'extraction' && index === messages.length - 1 && (
                    <ExtractionReviewForm fields={msg.fields} disabled={sending} onSubmit={handleExtractionSubmit} />
                  )}
                  {msg.options && index === messages.length - 1 && (
                    <div className="pawbot-suggested-list pawbot-option-list">
                      {msg.options.map((option) => (
                        <button
                          key={option}
                          type="button"
                          className="pawbot-suggested-btn"
                          disabled={sending}
                          onClick={() => handleOptionPick(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {sending && (
              <div className="pawbot-message-row pawbot-message-row-bot">
                <img src="/pawbot.png" alt="PawBot" className="pawbot-message-avatar" />
                <div className="pawbot-bubble pawbot-bubble-bot pawbot-bubble-typing">
                  <span className="pawbot-typing-label">{thinkingLabel}</span>
                  <span className="pawbot-typing-dots">
                    <span className="pawbot-typing-dot" />
                    <span className="pawbot-typing-dot" />
                    <span className="pawbot-typing-dot" />
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="pawbot-chat-footer">
            <input type="file" ref={fileInputRef} className="pawbot-file-input" accept=".pdf,.doc,.docx,image/png,image/jpeg" onChange={handleFilePicked} />
            <button
              type="button"
              className="pawbot-attach"
              disabled={sending || isGuest}
              onClick={() => fileInputRef.current?.click()}
              aria-label={isGuest ? 'Sign in to upload a pet profile document or photo' : 'Upload a pet profile document or photo'}
              title={isGuest ? 'Sign in to upload a pet profile document or photo' : 'Upload a pet profile document or photo'}
            >
              📎
            </button>
            <textarea
              ref={textareaRef}
              rows={1}
              placeholder="Write your message here"
              className="pawbot-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onPaste={handlePaste}
              disabled={sending}
            />
            <button className="pawbot-send" onClick={handleSend} disabled={sending} aria-label="Send message">
              ➤
            </button>
          </div>

          <button className="pawbot-close" onClick={toggle} aria-label="Close PawBot">
            ×
          </button>
        </div>
      )}

      <PaymentProofModal
        isOpen={Boolean(paymentProofPrompt)}
        onClose={handlePaymentProofModalClose}
        token={token}
        referenceType={paymentProofPrompt?.referenceType}
        referenceId={paymentProofPrompt?.referenceId}
        onUploaded={handlePaymentProofUploaded}
      />
    </>
  )
}

// Editable form for an extraction_review interrupt's extracted_fields --
// the agent layer's own spec: "render an editable form, not raw text; the
// user's edited version comes back as resume.reviewed_fields."
function ExtractionReviewForm({ fields, disabled, onSubmit }) {
  const [draft, setDraft] = useState(() => ({ ...fields }))

  return (
    <div className="pawbot-extraction-form">
      {Object.entries(draft).map(([key, value]) => (
        <label key={key} className="pawbot-extraction-field">
          <span>{key.replace(/_/g, ' ')}</span>
          <input
            type="text"
            value={value ?? ''}
            disabled={disabled}
            onChange={(e) => setDraft((prev) => ({ ...prev, [key]: e.target.value }))}
          />
        </label>
      ))}
      <button type="button" className="pawbot-btn pawbot-btn--confirm" disabled={disabled} onClick={() => onSubmit(draft)}>
        Use This Information
      </button>
    </div>
  )
}
