import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const userName = "Admin";
  const initial = userName.charAt(0).toUpperCase();

  return (
    <div className="w-full bg-white/90 backdrop-blur-md shadow-sm px-8 py-3 flex justify-between items-center border-b">

      {/* 🔹 Left - Logo */}
      <h1
        onClick={() => navigate("/dashboard")}
        className="text-2xl font-bold text-blue-600 cursor-pointer tracking-wide"
      >
        Campus Tracker
      </h1>

      {/* 🔹 Center - Actions */}
      <div className="flex gap-3">
        <button
          onClick={() => navigate("/add-item")}
          className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
        >
          ➕ <span className="hidden sm:inline">Report</span>
        </button>

        <button
          onClick={() => navigate("/view-items")}
          className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
        >
          🔍 <span className="hidden sm:inline">Search</span>
        </button>
      </div>

      {/* 🔹 Right - Profile */}
      <div className="flex items-center gap-3">

        {/* Name */}
        <span className="text-gray-700 font-medium hidden md:block">
          {userName}
        </span>

        {/* Avatar */}
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 text-white flex items-center justify-center rounded-full font-semibold shadow-sm hover:scale-105 transition">
          {initial}
        </div>

      </div>

    </div>
  );
}