
import { useState, type KeyboardEvent } from 'react'
import './App.css'

type Message = {
  id: number
  role: 'user' | 'assistant'
  content: string
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: 'assistant',
    content:
      "Hello! I'm HandyBuddy, your personal AI assistant. I can help you answer questions, work with files, understand information and eventually interact with your desktop. What would you like to do?",
  },
]

function App() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState('')
  const [activeChat, setActiveChat] = useState('New conversation')

  function sendMessage() {
    const text = input.trim()
    if (!text) return

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: text,
    }

    setMessages((current) => [...current, userMessage])
    setInput('')
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendMessage()
    }
  }

  function startNewChat() {
    setMessages(initialMessages)
    setInput('')
    setActiveChat('New conversation')
  }

  function useSuggestion(text: string) {
    setInput(text)
  }

  return (
    <main className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">H</div>
          <span>HandyBuddy</span>
        </div>

        <button className="new-chat-button" onClick={startNewChat}>
          <span className="plus-icon">＋</span>
          New chat
          <span className="shortcut">Ctrl K</span>
        </button>

        <div className="sidebar-section">
          <p className="section-label">WORKSPACE</p>

          <button className="nav-item active">
            <span>◫</span>
            Assistant
          </button>

          <button className="nav-item">
            <span>▤</span>
            Files
          </button>

          <button className="nav-item">
            <span>⌘</span>
            Tools
          </button>
        </div>

        <div className="sidebar-section history-section">
          <p className="section-label">RECENT CHATS</p>

          <button
            className="history-item selected"
            onClick={() => setActiveChat('New conversation')}
          >
            <span>◌</span>
            {activeChat}
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="user-profile">
            <div className="avatar">M</div>
            <div className="user-details">
              <strong>My workspace</strong>
              <span>Local assistant</span>
            </div>
            <span className="profile-menu">···</span>
          </div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="topbar-left">
            <span className="page-title">Assistant</span>
            <span className="breadcrumb">/</span>
            <span className="current-page">{activeChat}</span>
          </div>

          <div className="topbar-right">
            <div className="connection-status">
              <span className="status-dot" />
              Local workspace
            </div>
            <button className="icon-button" title="Settings">
              ⚙
            </button>
          </div>
        </header>

        <div className="chat-area">
          <div className="conversation">
            {messages.length === 1 && (
              <div className="welcome">
                <div className="welcome-icon">
                  <span>H</span>
                </div>

                <p className="welcome-eyebrow">
                  YOUR PERSONAL AI ASSISTANT
                </p>

                <h1>How can I help you today?</h1>

                <p className="welcome-description">
                  Ask questions, explore ideas, or get help with your everyday tasks.
                </p>

                <div className="suggestions">
                  <button onClick={() => useSuggestion('Explain a technical concept to me')}>
                    <span className="suggestion-icon purple">✳</span>
                    <span>
                      <strong>Learn something</strong>
                      <small>Explain a technical concept</small>
                    </span>
                  </button>

                  <button onClick={() => useSuggestion('Help me organise my files')}>
                    <span className="suggestion-icon blue">▤</span>
                    <span>
                      <strong>Manage files</strong>
                      <small>Organise and understand files</small>
                    </span>
                  </button>

                  <button onClick={() => useSuggestion('Help me write some Python code')}>
                    <span className="suggestion-icon green">{'{ }'}</span>
                    <span>
                      <strong>Write code</strong>
                      <small>Build and debug applications</small>
                    </span>
                  </button>

                  <button onClick={() => useSuggestion('What can you help me with?')}>
                    <span className="suggestion-icon orange">✧</span>
                    <span>
                      <strong>Explore ideas</strong>
                      <small>Discover what HandyBuddy can do</small>
                    </span>
                  </button>
                </div>
              </div>
            )}

            <div className="messages">
              {messages.map((message) => (
                <article className={`message ${message.role}`} key={message.id}>
                  <div className="message-avatar">
                    {message.role === 'assistant' ? 'H' : 'M'}
                  </div>

                  <div className="message-content">
                    <div className="message-heading">
                      <strong>
                        {message.role === 'assistant' ? 'HandyBuddy' : 'You'}
                      </strong>

                      {message.role === 'assistant' && (
                        <span className="assistant-tag">AI ASSISTANT</span>
                      )}
                    </div>

                    <p>{message.content}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="composer-area">
            <div className="composer">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message HandyBuddy..."
                rows={1}
              />

              <div className="composer-toolbar">
                <div className="composer-tools">
                  <button
                    title="Attach file"
                    className="tool-button"
                    type="button"
                  >
                    ＋
                  </button>
                  <span className="composer-hint">Local AI assistant</span>
                </div>

                <div className="composer-actions">
                  <span className="enter-hint">Enter to send</span>
                  <button
                    className="send-button"
                    onClick={sendMessage}
                    disabled={!input.trim()}
                    title="Send message"
                    type="button"
                  >
                    ↑
                  </button>
                </div>
              </div>
            </div>

            <p className="disclaimer">
              HandyBuddy can make mistakes. Verify important information.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
