import { createContext, useState, useContext } from "react";
import { initialChats } from "../data/chatsData";


const ChatContext = createContext();


export function ChatProvider({ children }) {
  // useState guarda la lista de chats y permite actualizarla
  const [chats, setChats] = useState(initialChats);

  
  const sendMessage = (chatId, text) => {
    const newMessage = {
      id: Date.now(), // Genera un número único usando la hora actual
      text: text,
      sender: "me", // "me" significa que lo enviaste tú
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    // Actualizamos la lista de chats agregando el mensaje al contacto correcto
    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === chatId
          ? { ...chat, messages: [...chat.messages, newMessage] }
          : chat
      )
    );
  };

  return (
    <ChatContext.Provider value={{ chats, sendMessage }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChats() {
  return useContext(ChatContext);
}
