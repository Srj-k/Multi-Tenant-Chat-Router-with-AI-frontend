import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

type Business = {
  id: string;
  name?: string;
};

function HomePage() {
  const [content, setContent] = useState("");
  const [businessId, setBusinessId] = useState("");
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Fetch businesses
  useEffect(() => {
    api
      .get("/api/business")
      .then((res) => {
        setBusinesses(res.data);
      })
      .catch(console.error);
  }, []);

  const sendMessage = async () => {
    if (!businessId || !content) return alert("Missing fields");

    try {
      setLoading(true);
      await api.post("/api/messages", {
        businessId,
        sender: "customer",
        content,
      });

      setContent("");
      alert("Message sent successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="w-full bg-gray-200 flex items-center justify-between px-8 p-2">
        <h2 className="text-xl font-semibold">AI Router</h2>
        <button
          className="bg-blue-500 p-2 rounded-lg text-white px-4"
          onClick={() => {
            navigate("/login");
          }}
        >
          Login
        </button>
      </header>

      <div className="max-w-md mx-auto mt-20 bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Mock Customer Message</h2>

        {/* Business Dropdown */}
        <select
          value={businessId}
          onChange={(e) => setBusinessId(e.target.value)}
          className="border w-full p-2 rounded mb-3"
        >
          <option value="" disabled hidden>
            Select a business
          </option>

          {businesses.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name ?? b.id}
            </option>
          ))}
        </select>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border w-full p-2 rounded mb-3"
          placeholder="Type customer message..."
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded w-full disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </div>
    </>
  );
}

export default HomePage;
