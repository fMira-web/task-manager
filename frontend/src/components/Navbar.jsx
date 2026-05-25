import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Navbar = ({ fullName }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {}
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">Task Manager</h1>
      <div className="flex items-center gap-4">
        <span className="text-gray-700 font-medium">{fullName}</span>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-1.5 rounded hover:bg-red-600 transition"
        >
          Chiqish
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
