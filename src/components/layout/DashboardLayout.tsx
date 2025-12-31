import type { ReactNode } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

type Props = {
  title: string;
  children: ReactNode;
};

function DashboardLayout({ title, children }: Props) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const userName = localStorage.getItem("user");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white flex fixed top-0 w-full items-center justify-between shadow px-6 py-4">
        <h1 className="text-xl font-semibold">{title}</h1>
        <h1 className="text-xl font-semibold">{userName}</h1>
        <button
          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg cursor-pointer"
          onClick={handleLogout}
        >
          Logout
        </button>
      </header>

      <main className="p-6 mt-18">{children}</main>
    </div>
  );
}

export default DashboardLayout;
