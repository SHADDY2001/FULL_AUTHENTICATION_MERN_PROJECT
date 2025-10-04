import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../api";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) navigate("/signin");
  }, [user, navigate]);

  const handleLogout = async () => {
    await logout();
    localStorage.removeItem("user");
    navigate("/signin");
  };

  if (!user) return null;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md text-center">
        <h2 className="text-3xl font-bold mb-4 text-purple-600">Dashboard</h2>
        <p className="text-lg mb-6">
          Welcome, <span className="font-semibold">{user.firstname}</span>!
        </p>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white py-3 px-6 rounded-xl hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
