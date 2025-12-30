import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

type Member = {
  id: string;
  name: string;
  email: string;
  departmentId: string;
};

function TeamTable() {
  const { token } = useAuth();
  const [team, setTeam] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const res = await api.get("/api/admin/agents", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setTeam(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load team members");
      } finally {
        setLoading(false);
      }
    };

    fetchAgents();
  }, [token]);

  return (
    <div className="bg-white rounded-lg shadow mt-6">
      <h2 className="text-lg font-semibold p-4 border-b">Team Members</h2>

      {loading && <p className="p-4 text-sm text-gray-500">Loading...</p>}
      {error && <p className="p-4 text-sm text-red-500">{error}</p>}

      {!loading && !error && (
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-3">Name</th>
              <th className="text-left p-3">Email</th>
            </tr>
          </thead>
          <tbody>
            {team.map((m) => (
              <tr key={m.id} className="border-t">
                <td className="p-3">{m.name}</td>
                <td className="p-3">{m.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TeamTable;
