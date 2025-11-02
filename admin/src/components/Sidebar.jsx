import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/orders", label: "Orders", icon: "📦" },
    { path: "/products", label: "Products", icon: "🛍️" },
    { path: "/users", label: "Users", icon: "👥" },
    { path: "/settings", label: "Settings", icon: "⚙️" },
  ];

  return (
    <aside className="bg-gray-900 text-white">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-green-400 bg-clip-text text-transparent">
          Admin Panel
        </h1>
      </div>
      <nav className="mt-6">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-6 py-3 hover:bg-gray-800 transition ${
              isActive(item.path) ? "bg-gray-800 border-l-4 border-pink-500" : ""
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
