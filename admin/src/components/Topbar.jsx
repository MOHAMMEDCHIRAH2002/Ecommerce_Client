import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { api } from "../app/api";
import { auth } from "../app/auth";

const pageTitles = {
  "/":         "Dashboard",
  "/orders":   "Orders",
  "/products": "Products",
  "/users":    "Users",
  "/settings": "Settings",
};

export default function Topbar() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const [unread, setUnread]  = useState(0);

  useEffect(() => {
    api.get("/notifications", { params: { read: "false" } })
      .then((r) => setUnread(r.data.length))
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    auth.logout();
    navigate("/login");
  };

  const title = pageTitles[location.pathname] || "Admin";

  return (
    <div
      className="flex items-center justify-between px-8 h-[72px] shrink-0 border-b"
      style={{
        backgroundColor: "var(--admin-surface)",
        borderColor: "var(--admin-border)",
      }}
    >
      {/* Page title */}
      <h1
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "1.1rem",
          fontWeight: 500,
          color: "var(--admin-text)",
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </h1>

      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <button
          className="relative w-9 h-9 flex items-center justify-center border transition-colors duration-200"
          style={{ borderColor: "var(--admin-border)", color: "var(--admin-text-muted)" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--admin-border-hover)";
            e.currentTarget.style.color = "var(--admin-accent)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--admin-border)";
            e.currentTarget.style.color = "var(--admin-text-muted)";
          }}
          aria-label="Notifications"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          {unread > 0 && (
            <span
              className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center text-[9px] font-bold"
              style={{ backgroundColor: "var(--admin-accent)", color: "var(--admin-bg)", fontFamily: "var(--font-label)" }}
            >
              {unread}
            </span>
          )}
        </button>

        {/* Divider */}
        <div className="w-px h-5" style={{ backgroundColor: "var(--admin-border)" }} />

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-[10px] border transition-all duration-200"
          style={{
            borderColor: "var(--admin-border)",
            color: "var(--admin-text-muted)",
            fontFamily: "var(--font-label)",
            letterSpacing: "0.12em",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--admin-accent)";
            e.currentTarget.style.color = "var(--admin-accent)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--admin-border)";
            e.currentTarget.style.color = "var(--admin-text-muted)";
          }}
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </div>
    </div>
  );
}
