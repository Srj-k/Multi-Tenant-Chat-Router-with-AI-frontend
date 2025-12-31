import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email) return;

    setLoading(true);
    try {
      console.log(email);
      const response = await api.post("/api/login", { email });
      const { token, user } = response.data;

      setAuth(token, user);

      if (user.role === "agent") navigate("/agent");
      else navigate("/admin");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  const USERS = [
    "support@demo.com",
    "billing@demo.com",
    "general@demo.com",
    "sales@demo.com",
    "admin@demo.com",
  ];

  return (
    <>
      <header className="px-3 p-2 fixed cursor-pointer">
        <button
          className=""
          onClick={() => {
            navigate("/");
          }}
        >
          Home
        </button>
      </header>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded-lg shadow-md w-80">
          <h2 className="text-xl font-semibold text-center mb-4">
            Chat Router Login
          </h2>

          <select
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select email</option>
            {USERS.map((email) => (
              <option key={email} value={email}>
                {email}
              </option>
            ))}
          </select>

          <button
            onClick={handleLogin}
            disabled={!email || loading}
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 "
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
      </div>
    </>
  );
}

export default Login;
