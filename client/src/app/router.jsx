import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import Shop from "../pages/Shop";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import OrderTracking from "../pages/OrderTracking";
import About from "../pages/About";
import Values from "../pages/Values";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Layout = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-white">
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

const router = createBrowserRouter([
  { path: "/", element: <Layout><Home /></Layout> },
  { path: "/shop", element: <Layout><Shop /></Layout> },
  { path: "/product/:id", element: <Layout><ProductDetails /></Layout> },
  { path: "/cart", element: <Layout><Cart /></Layout> },
  { path: "/checkout", element: <Layout><Checkout /></Layout> },
  { path: "/track/:id", element: <Layout><OrderTracking /></Layout> },
  { path: "/about", element: <Layout><About /></Layout> },
  { path: "/values", element: <Layout><Values /></Layout> },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
