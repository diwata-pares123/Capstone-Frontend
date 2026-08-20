import { useState, useEffect } from 'react'
import '../styles/pawbot.css'

const SUGGESTED_QUESTIONS = [
  'Are you open 24/7?',
  'Do you have parking available?',
  'What payment methods do you accept?',
]

export default function PawBotWidget({ userName }) {
  const displayName = userName && userName.trim() ? userName.trim() : 'Pawrent'
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { sender: 'bot', text: `Good Day, ${displayName}!` },
  ])
  const [input, setInput] = useState('')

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

  const toggle = () => setOpen((prev) => !prev)

  const handleQuestionClick = (question) => {
    setMessages((prev) => [...prev, { sender: 'user', text: question }])
    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: 'bot', text: `Let me help you with: ${question}` }])
    }, 600)
  }

  const handleSend = () => {
    if (!input.trim()) return
    setMessages((prev) => [...prev, { sender: 'user', text: input.trim() }])
    setInput('')
    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: 'bot', text: 'Thanks for your message! A staff member will assist you soon.' }])
    }, 600)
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

          <div className="pawbot-chat-body">
            {messages.map((msg, index) => (
              <div key={index} className={`pawbot-message-row pawbot-message-row-${msg.sender}` }>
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
              {SUGGESTED_QUESTIONS.map((question) => (
                <button
                  key={question}
                  className="pawbot-suggested-btn"
                  onClick={() => handleQuestionClick(question)}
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
