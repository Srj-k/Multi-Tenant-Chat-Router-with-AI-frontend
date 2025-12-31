import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { ChatBubble } from "../components/common/ChatBubble";

type Message = {
  id: string;
  sender: "customer" | "agent";
  content: string;
  createdAt: string;
};

type ConversationResponse = {
  id: string;
  status: string;
  messages: Message[];
};

function ChatPage({ type }: { type: "admin" | "agent" }) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<string>("");
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);

  const url =
    type === "admin"
      ? `/api/admin/conversations/${id}`
      : `/api/agent/chats/${id}`;

  // Fetch conversation
  const fetchConversation = async () => {
    if (!id) return;

    try {
      const res = await api.get<ConversationResponse>(url);

      const sortedMessages = [...res.data.messages].sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );

      setMessages(sortedMessages);
      setStatus(res.data.status);
    } catch (err) {
      console.error("Failed to fetch conversation", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConversation();

    const interval = setInterval(fetchConversation, 3000);
    return () => clearInterval(interval);
  }, [id, url]);

  // Send message
  const sendMessage = async () => {
    if (!newMessage.trim() || !id) return;

    try {
      setSending(true);

      const res = await api.post(`/api/agent/chats/${id}/messages`, {
        content: newMessage,
      });

      setMessages((prev) => [...prev, res.data]);
      setNewMessage("");
    } catch (err) {
      console.error("Failed to send message", err);
    } finally {
      setSending(false);
    }
  };

  // Close chat
  const closeChat = async () => {
    if (!id) return;

    try {
      await api.patch(`/api/agent/chats/${id}/close`);
      setStatus("closed");
    } catch (err) {
      console.error("Failed to close chat", err);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        Loading conversation...
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-white flex justify-between items-center shadow px-6 py-4">
        <div className="flex gap-3 items-center">
          <div>
            <h2 className="font-semibold text-lg">Conversation</h2>
            <p className="text-sm text-gray-500 capitalize">Status: {status}</p>
          </div>
          {type === "agent" && status !== "closed" && (
            <button
              onClick={closeChat}
              className="mt-2 text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Close chat
            </button>
          )}

          {status === "closed" && (
            <p className="mt-2 text-sm text-red-500">
              This conversation is closed
            </p>
          )}
        </div>

        <button
          onClick={() => navigate(-1)}
          className="text-sm text-blue-600 hover:underline"
        >
          ← Back
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m) => (
          <ChatBubble key={m.id} message={m} />
        ))}
      </div>

      {/* Input (Agent only & open chat) */}
      {type === "agent" && status !== "closed" && (
        <div className="bg-white border-t p-4 flex gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
            className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring"
          />

          <button
            onClick={sendMessage}
            disabled={sending}
            className="bg-blue-500 text-white px-4 rounded-lg disabled:opacity-50"
          >
            Send
          </button>
        </div>
      )}
    </div>
  );
}

export default ChatPage;
