import { useState, useEffect, useRef } from 'react'
import '../styles/pawbot.css'
import { addInquiry, getInquiries, inquiryClientKey, markInquiriesNotified, subscribeToInquiries } from '../utils/inquiryStore.js'

// Answers mirror the FAQs on the About Us page so PawBot never contradicts it.
const ANSWERS = {
  hours:
    'Our Pet Hotel (Pawtel) is open 24 hours a day, even on holidays — walk-ins are welcome from 9:00 AM to 6:00 PM. Grooming (Pawlor) is open daily from 10:00 AM to 7:00 PM, and our pet essentials store from 9:00 AM to 6:00 PM. Daycare, training, and vet consultations are by appointment.',
  parking:
    "We're on the 3rd Floor of Allianceland Tower, Paseo de Roxas cor. Dela Rosa St., Legazpi Village, Makati City. For parking arrangements, please message our front desk through Facebook Messenger before your visit and we'll be happy to help.",
  payment:
    'We accept Cash, GCash, and Credit/Debit Card. You can choose how to pay each time you check out.',
  location:
    'Pawsitive is on the 3rd Floor of Allianceland Tower, Paseo de Roxas cor. Dela Rosa St., Legazpi Village, Makati City. You can find us on the Location Map in our About Us page.',
  booking:
    'You can book through our Bookings page, or message us on Facebook Messenger and our team will assist you.',
  services:
    'We offer pet hotel, daycare, luxury grooming & spa, vet consultations (vaccinations), dog training, and in-store pet essentials.',
}

const SUGGESTED_QUESTIONS = [
  { question: 'Are you open 24/7?', answer: ANSWERS.hours },
  { question: 'Do you have parking available?', answer: ANSWERS.parking },
  { question: 'What payment methods do you accept?', answer: ANSWERS.payment },
]

// Simple keyword matching for typed messages; anything else goes to staff.
const KEYWORD_ANSWERS = [
  { pattern: /\b(open|hours?|24\/?7|time|schedule|close[sd]?)\b/i, answer: ANSWERS.hours },
  { pattern: /\bpark(ing)?\b/i, answer: ANSWERS.parking },
  { pattern: /\b(pay(ment)?|gcash|cash|card|credit|debit)\b/i, answer: ANSWERS.payment },
  { pattern: /\b(where|location|address|located|map)\b/i, answer: ANSWERS.location },
  { pattern: /\b(book(ing)?|reserv(e|ation)|appointment)\b/i, answer: ANSWERS.booking },
  { pattern: /\b(services?|offer)\b/i, answer: ANSWERS.services },
]

const FALLBACK_ANSWER = 'Thanks for your message! A staff member will assist you soon.'

const matchAnswer = (text) => KEYWORD_ANSWERS.find(({ pattern }) => pattern.test(text))?.answer

export default function PawBotWidget({ userName, userEmail }) {
  const displayName = userName && userName.trim() ? userName.trim() : 'Pawrent'
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { sender: 'bot', text: `Good Day, ${displayName}!` },
  ])
  const [input, setInput] = useState('')
  const bodyRef = useRef(null)

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 0) {
        return [{ sender: 'bot', text: `Good Day, ${displayName}!` }]
      }
      const first = prev[0]
      if (first.sender === 'bot') {
        return [{ ...first, text: `Good Day, ${displayName}!` }, ...prev.slice(1)]
      }
      return prev
    })
  }, [displayName])

  // Keep the newest message in view
  useEffect(() => {
    if (open && bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [messages, open])

  // Front Desk replies to this client's forwarded questions, shown in the
  // chat the next time it's open and then marked as delivered.
  useEffect(() => {
    if (!open) return undefined
    const clientKey = inquiryClientKey(displayName, userEmail)
    const deliverReplies = () => {
      const replies = getInquiries().filter((inq) => (
        inq.clientKey === clientKey && inq.status === 'answered' && !inq.clientNotified
      ))
      if (!replies.length) return
      setMessages((prev) => [
        ...prev,
        ...replies.map((inq) => ({ sender: 'bot', text: `Front Desk replied to "${inq.text}": ${inq.reply}` })),
      ])
      markInquiriesNotified(replies.map((inq) => inq.id))
    }
    deliverReplies()
    return subscribeToInquiries(deliverReplies)
  }, [open, displayName, userEmail])

  const toggle = () => setOpen((prev) => !prev)

  const ask = (text, answer) => {
    setMessages((prev) => [...prev, { sender: 'user', text }])
    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: 'bot', text: answer }])
    }, 600)
  }

  const handleSend = () => {
    const text = input.trim()
    if (!text) return
    setInput('')
    const answer = matchAnswer(text)
    // Anything PawBot can't answer is forwarded to Front Desk's Client Inquiries
    if (!answer) addInquiry({ name: displayName, email: userEmail, text })
    ask(text, answer || FALLBACK_ANSWER)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSend()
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
                <div className={`pawbot-bubble pawbot-bubble-${msg.sender}`}>{msg.text}</div>
              </div>
            ))}
          </div>

          <div className="pawbot-suggested">
            <span className="pawbot-suggested-label">Suggested Questions:</span>
            <div className="pawbot-suggested-list">
              {SUGGESTED_QUESTIONS.map(({ question, answer }) => (
                <button
                  key={question}
                  className="pawbot-suggested-btn"
                  onClick={() => ask(question, answer)}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          <div className="pawbot-chat-footer">
            <input
              type="text"
              placeholder="Write your message here"
              className="pawbot-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button className="pawbot-send" onClick={handleSend} aria-label="Send message">
              ➤
            </button>
          </div>

          <button className="pawbot-close" onClick={toggle} aria-label="Close PawBot">
            ×
          </button>
        </div>
      )}
    </>
  )
}
