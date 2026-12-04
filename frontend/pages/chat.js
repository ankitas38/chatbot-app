import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/router";
import { useAuth } from "../utils/AuthContext";
import api from "../services/api";
import { connectSocket, disconnectSocket } from "../services/socket";
import Sidebar, { MenuIcon } from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";

export default function Chat() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("casual");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const loggedIn = !!user;

  const loadConversations = useCallback(async () => {
    try {
      const { data } = await api.get("/api/conversations");
      setConversations(data);
    } catch {}
  }, []);

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [user, loading, router]);

  useEffect(() => {
    if (!loggedIn) return;
    loadConversations();

    const socket = connectSocket();
    const onReceive = ({ conversation, userMessage, aiMessage }) => {
      setMessages((prev) => [...prev.filter((m) => !m.temp), userMessage, aiMessage]);
      setActiveId(conversation._id);
      loadConversations();
    };
    const onTyping = (value) => setTyping(value);
    const onError = (msg) => {
      setMessages((prev) => prev.filter((m) => !m.temp));
      setError(msg);
    };

    socket.on("receive_message", onReceive);
    socket.on("typing", onTyping);
    socket.on("chat_error", onError);

    return () => {
      socket.off("receive_message", onReceive);
      socket.off("typing", onTyping);
      socket.off("chat_error", onError);
      disconnectSocket();
    };
  }, [loggedIn, loadConversations]);

  const selectConversation = async (id) => {
    setError("");
    setActiveId(id);
    setMessages([]);
    try {
      const { data } = await api.get(`/api/conversations/${id}`);
      setMessages(data.messages);
    } catch (err) {
      setError(err.response?.data?.message || "Chat didn't load");
    }
  };

  const newChat = () => {
    setActiveId(null);
    setMessages([]);
    setError("");
  };

  const deleteConversation = async (id) => {
    if (!window.confirm("Should I Delete this Chat?")) return;
    try {
      await api.delete(`/api/conversations/${id}`);
      if (id === activeId) newChat();
      loadConversations();
    } catch {
      setError("Chat was not Deleted");
    }
  };

  const sendMessage = (content) => {
    setError("");
    setMessages((prev) => [
      ...prev,
      { _id: `temp-${Date.now()}`, role: "user", content, temp: true },
    ]);
    connectSocket().emit("send_message", {
      conversationId: activeId,
      content,
      category,
    });
  };

  const rateMessage = async (id, rating, feedback) => {
    try {
      await api.patch(`/api/chat/messages/${id}/rate`, { rating, feedback });
      setMessages((prev) =>
        prev.map((m) =>
          m._id === id ? { ...m, rating, feedback: feedback ?? m.feedback } : m
        )
      );
    } catch {}
  };

  if (loading || !user) return <p className="p-6">Loading...</p>;

  return (
    <div className="flex h-screen bg-white dark:bg-[#131314]">
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={selectConversation}
        onNew={newChat}
        onDelete={deleteConversation}
        user={user}
        onLogout={() => {
          logout();
          router.push("/login");
        }}
        open={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center gap-3 px-4 py-3">
          {!sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              title="Open the Sidebar"
            >
              <MenuIcon />
            </button>
          )}
          <span className="text-lg font-medium text-gray-700 dark:text-gray-200">
            {user.settings?.chatbotName || "AI Assistant"}
          </span>
        </div>

        <ChatWindow
          messages={messages}
          typing={typing}
          chatbotName={user.settings?.chatbotName || "AI Assistant"}
          onRate={rateMessage}
        />

        {error && (
          <p className="text-red-500 text-sm max-w-3xl mx-auto w-full px-4">{error}</p>
        )}

        {!activeId && (
          <div className="max-w-3xl mx-auto w-full px-4 pb-2 text-sm text-gray-600 dark:text-gray-300">
            Chat type:{" "}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1e1f20] text-gray-800 dark:text-white px-3 py-1 outline-none"
            >
              <option value="casual" className="bg-white text-gray-800 dark:bg-[#1e1f20] dark:text-white">
                Casual
              </option>
              <option value="professional" className="bg-white text-gray-800 dark:bg-[#1e1f20] dark:text-white">
                Professional
              </option>
              <option value="creative" className="bg-white text-gray-800 dark:bg-[#1e1f20] dark:text-white">
                Creative
              </option>
            </select>
          </div>
        )}

        <ChatInput onSend={sendMessage} disabled={typing} />
      </main>
    </div>
  );
}