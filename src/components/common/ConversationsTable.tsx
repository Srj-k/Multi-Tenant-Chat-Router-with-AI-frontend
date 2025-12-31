import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { useNavigate } from "react-router-dom";

type Conversation = {
  id: string;
  department: string;
  status: string;
  message: string;
};

function ConversationsTable({ type }: { type: "agent" | "admin" }) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const url =
    type === "admin" ? "/api/admin/conversations" : "/api/agent/chats";

  const fetchConversations = async () => {
    try {
      const res = await api.get(url);

      const formatted = res.data.map((c: any) => ({
        id: c.id,
        message: "New customer message",
        department: c.department,
        status: c.status.replace("_", " "),
      }));

      setConversations(formatted);
    } catch (error) {
      console.error("Failed to fetch conversations", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // initial load
    fetchConversations();

    // poll every 5 seconds
    const interval = setInterval(fetchConversations, 5000);

    return () => clearInterval(interval);
  }, [url]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow mt-6 p-4">
        Loading conversations...
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow mt-6">
      <h2 className="text-lg font-semibold p-4 border-b">
        Active Conversations
      </h2>

      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="text-left p-3">Message</th>
            {type === "admin" && <th className="text-left p-3">Department</th>}
            <th className="text-left p-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {conversations.map((c) => (
            <tr
              key={c.id}
              className="border-t hover:bg-gray-100 cursor-pointer"
              onClick={() => navigate(`/${type}/chat/${c.id}`)}
            >
              <td className="p-3">{c.message}</td>
              {type === "admin" && <td className="p-3">{c.department}</td>}
              <td className="p-3 capitalize">{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ConversationsTable;
