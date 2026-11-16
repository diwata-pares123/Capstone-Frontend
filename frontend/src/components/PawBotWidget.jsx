import { useState, useEffect, useRef } from 'react'
import '../styles/pawbot.css'
import { getInquiries, inquiryClientKey, markInquiriesNotified, subscribeToInquiries } from '../utils/inquiryStore.js'
import { sendChatMessage, extractPetProfile } from '../services/pawbotService.js'
import PaymentProofModal from './PaymentProofModal.jsx'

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

export default function PawBotWidget({ userName, userEmail, token, role }) {
  const displayName = userName && userName.trim() ? userName.trim() : 'Pawrent'
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { sender: 'bot', text: `Good Day, ${displayName}!` },
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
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

  const sendToChat = async ({ message, resume }) => {
    setSending(true)
    try {
      const result = await sendChatMessage({ token, role, thread_id: threadIdRef.current, message, resume })
      handleChatResult(result)
    } catch {
      setMessages((prev) => [...prev, { sender: 'bot', text: "Sorry, I'm having trouble connecting right now. Please try again in a moment." }])
    } finally {
      setSending(false)
    }
  }

  const handleSend = () => {
    const text = input.trim()
    if (!text || sending) return
    setInput('')
    setMessages((prev) => [...prev, { sender: 'user', text }])
    // A clarification interrupt's free-text reply goes back as resume.answer
    // on the same thread, not as a new top-level message.
    if (pendingInterrupt?.type === 'clarification') {
      sendToChat({ resume: { answer: text } })
    } else {
      sendToChat({ message: text })
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSend()
    }
  }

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

  const handleFilePicked = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file || sending) return
    setMessages((prev) => [...prev, { sender: 'user', text: `📎 ${file.name}` }])
    setSending(true)
    try {
      const extractRes = await extractPetProfile({ token, file })
      if (!extractRes?.extracted) {
        setMessages((prev) => [...prev, { sender: 'bot', text: "Sorry, I couldn't read that file. Please try a clearer PDF, Word document, or photo." }])
        return
      }
      // Per the agent-layer's own documented usage: follow an extraction
      // with a normal /chat message to drive the review+confirm turn.
      const result = await sendChatMessage({ token, role, thread_id: threadIdRef.current, message: 'create this pet from the extraction' })
      handleChatResult(result)
    } catch {
      setMessages((prev) => [...prev, { sender: 'bot', text: "Sorry, I'm having trouble reading that file right now. Please try again in a moment." }])
    } finally {
      setSending(false)
    }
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
                  {msg.text}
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
                  <span className="pawbot-typing-dot" />
                  <span className="pawbot-typing-dot" />
                  <span className="pawbot-typing-dot" />
                </div>
              </div>
            )}
          </div>

          <div className="pawbot-chat-footer">
            <input type="file" ref={fileInputRef} className="pawbot-file-input" accept=".pdf,.doc,.docx,image/png,image/jpeg" onChange={handleFilePicked} />
            <button
              type="button"
              className="pawbot-attach"
              disabled={sending}
              onClick={() => fileInputRef.current?.click()}
              aria-label="Upload a pet profile document or photo"
              title="Upload a pet profile document or photo"
            >
              📎
            </button>
            <input
              type="text"
              placeholder="Write your message here"
              className="pawbot-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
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
