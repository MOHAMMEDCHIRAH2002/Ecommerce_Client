import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Orders from "../pages/Orders";
import Products from "../pages/Products";
import Users from "../pages/Users";
import Settings from "../pages/Settings";
import { auth } from "./auth";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const Shell = ({ children }) => (
  <div className="min-h-screen grid md:grid-cols-[240px_1fr]">
    <Sidebar />
    <div className="bg-white">
      <Topbar />
      <div className="p-4">{children}</div>
    </div>
  </div>
);

const Guard = (el) => (auth.isAuthed() ? el : <Navigate to="/login" replace />);

const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  { path: "/", element: Guard(<Shell><Dashboard /></Shell>) },
  { path: "/orders", element: Guard(<Shell><Orders /></Shell>) },
  { path: "/products", element: Guard(<Shell><Products /></Shell>) },
  { path: "/users", element: Guard(<Shell><Users /></Shell>) },
  { path: "/settings", element: Guard(<Shell><Settings /></Shell>) },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
