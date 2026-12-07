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
              <img src={chat.avatar} alt={`Foto de ${chat.name}`} className="avatar" />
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
