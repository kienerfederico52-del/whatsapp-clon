import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useChats } from "../context/ChatContext";

export function ChatWindow() {
  const { chatId } = useParams();
  const { chats, sendMessage } = useChats();
  const [text, setText] = useState("");

  const currentChat = chats.find((c) => c.id === chatId);

  if (!currentChat) {
    return (
      <main className="chat-window empty hide-on-mobile">
        <div className="welcome-box">
          <h2>WhatsApp Web</h2>
          <p>Selecciona un chat de la izquierda para empezar a conversar.</p>
        </div>
      </main>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(currentChat.id, text);
    setText("");
  };

  return (
    <main className="chat-window">
      <header className="chat-header">
        <Link to="/" className="back-btn" aria-label="Volver a la lista">
          ←
        </Link>
        <div className="avatar" aria-label={`Foto de ${currentChat.name}`}>
          <svg viewBox="0 0 212 212" width="48" height="48">
            <circle cx="106" cy="106" r="106" fill="#DFE5E7" />
            <circle cx="106" cy="84" r="30" fill="#FFFFFF" />
            <path
              d="M106 135c-23.3 0-43.6 12.1-55.2 30.3 14.5 16.4 35.7 26.7 59.2 26.7 21.6 0 41.3-8.7 55.6-22.8-11.2-20.3-32.8-34.2-59.6-34.2z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
        <div>
          <h2>{currentChat.name}</h2>
          <small>{currentChat.status}</small>
        </div>
      </header>

      <section className="messages-area">
        {currentChat.messages.map((msg) => (
          <div
            key={msg.id}
            className={`message-bubble ${msg.sender === "me" ? "sent" : "received"}`}
          >
            <p>{msg.text}</p>
            <span className="msg-time">{msg.time}</span>
          </div>
        ))}
      </section>

      <form className="message-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          aria-label="Escribe un mensaje"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" aria-label="Enviar mensaje">
          Enviar
        </button>
      </form>
    </main>
  );
}
