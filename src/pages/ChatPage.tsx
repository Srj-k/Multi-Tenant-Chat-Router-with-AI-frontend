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

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";
import { ChatBubble } from "../components/chat/ChatBubble";
import { useNavigate } from "react-router-dom";

function ChatPage() {
  const { id } = useParams<{ id: string }>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<string>("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;

    api
      .get<ConversationResponse>(`/api/admin/conversations/${id}`)
      .then((res) => {
        setMessages(res.data.messages);
        setStatus(res.data.status);
      })
      .catch(console.error);
  }, [id]);

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-white flex justify-between shadow px-6 py-4">
        <div>
          <h2 className="font-semibold text-lg">Conversation</h2>
          <p className="text-sm text-gray-500 capitalize">Status: {status}</p>
        </div>
        <button className="cursor-pointer" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m) => (
          <ChatBubble key={m.id} message={m} />
        ))}
      </div>

      {/* Input box (UI only for now) */}
      <div className="bg-white border-t p-4 flex gap-2">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring"
        />
        <button className="bg-blue-500 text-white px-4 rounded-lg">Send</button>
      </div>
    </div>
  );
}

export default ChatPage;
