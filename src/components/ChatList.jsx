import { Link, useSearchParams, useParams } from "react-router-dom";
import { useChats } from "../context/ChatContext";

export function ChatList() {
  const { chats } = useChats();
  const [searchParams, setSearchParams] = useSearchParams();
  const { chatId } = useParams();

  const search = searchParams.get("search") || "";

  const handleSearch = (e) => {
    const value = e.target.value;
    if (value) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <aside className={`sidebar ${chatId ? "hide-on-mobile" : ""}`}>
      <header className="sidebar-header">
        <h1>WhatsApp</h1>
      </header>

      <div className="search-box">
        <input
          type="text"
          placeholder="Buscar un chat..."
          aria-label="Buscar un chat"
          value={search}
          onChange={handleSearch}
        />
      </div>

      <div className="chat-list">
        {filteredChats.map((chat) => {
          const lastMessage = chat.messages[chat.messages.length - 1];
          const isActive = chat.id === chatId;

          return (
            <Link
              key={chat.id}
              to={`/chat/${chat.id}`}
              className={`chat-item ${isActive ? "active" : ""}`}
            >
              <div className="avatar" aria-label={`Foto de ${chat.name}`}>
                <svg viewBox="0 0 212 212" width="48" height="48">
                  <circle cx="106" cy="106" r="106" fill="#DFE5E7" />
                  <circle cx="106" cy="84" r="30" fill="#FFFFFF" />
                  <path
                    d="M106 135c-23.3 0-43.6 12.1-55.2 30.3 14.5 16.4 35.7 26.7 59.2 26.7 21.6 0 41.3-8.7 55.6-22.8-11.2-20.3-32.8-34.2-59.6-34.2z"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>
              <div className="chat-info">
                <div className="chat-top">
                  <strong>{chat.name}</strong>
                  <span>{lastMessage?.time}</span>
                </div>
                <p>{lastMessage ? lastMessage.text : "Sin mensajes"}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
