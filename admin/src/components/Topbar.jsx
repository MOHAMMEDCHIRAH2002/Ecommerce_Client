import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../app/api";
import { auth } from "../app/auth";

export default function Topbar() {
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    api.get("/notifications", { params: { read: "false" } })
      .then((r) => setUnread(r.data.length))
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    auth.logout();
    navigate("/login");
  };

  return (
    <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
      <h2 className="text-xl font-semibold text-gray-800">Admin Dashboard</h2>
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative p-2 hover:bg-gray-100 rounded-xl transition">
          <span className="text-2xl">🔔</span>
          {unread > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded-xl bg-gray-900 text-white hover:bg-gray-800 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
