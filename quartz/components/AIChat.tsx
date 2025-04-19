import { Component } from "./types"

export const AIChat: Component = () => {
  const OLLAMA_API_KEY = process.env.OLLAMA_API_KEY || ''

  return (
    <div className="ai-chat">
      <div className="chat-container">
        <div className="chat-messages" id="chat-messages"></div>
        <div className="chat-input">
          <input type="text" id="user-input" placeholder="Ask me anything about the knowledge base..." />
          <button id="send-button">Send</button>
        </div>
      </div>
    </div>
  )
}

AIChat.css = `
.ai-chat {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 400px;
  max-height: 600px;
  background: var(--light);
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  display: flex;
  flex-direction: column;
}

.chat-container {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  max-height: 500px;
}

.chat-input {
  display: flex;
  padding: 1rem;
  border-top: 1px solid var(--lightgray);
}

.chat-input input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid var(--lightgray);
  border-radius: 5px;
  margin-right: 0.5rem;
}

.chat-input button {
  padding: 0.5rem 1rem;
  background: var(--secondary);
  color: var(--light);
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.chat-input button:hover {
  background: var(--tertiary);
}

.message {
  margin-bottom: 1rem;
  padding: 0.5rem;
  border-radius: 5px;
}

.user-message {
  background: var(--highlight);
  margin-left: 2rem;
}

.ai-message {
  background: var(--lightgray);
  margin-right: 2rem;
}
` 