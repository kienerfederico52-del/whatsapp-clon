import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ChatProvider } from "./context/ChatContext";
import { ChatList } from "./components/ChatList";
import { ChatWindow } from "./components/ChatWindow";
import "./App.css";

function Layout() {
  return (
    <div className="app-container">
      <ChatList />
      <ChatWindow />
    </div>
  );
}

export function App() {
  return (
    <ChatProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />} />
          <Route path="/chat/:chatId" element={<Layout />} />
        </Routes>
      </BrowserRouter>
    </ChatProvider>
  );
}

export default App;
