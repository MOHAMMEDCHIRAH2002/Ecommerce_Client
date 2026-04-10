import { useState } from "react";
import { createBrowserRouter, RouterProvider, useLocation } from "react-router-dom";
import About from "../pages/About";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Home from "../pages/Home";
import OrderTracking from "../pages/OrderTracking";
import ProductDetails from "../pages/ProductDetails";
import Shop from "../pages/Shop";
import Values from "../pages/Values";
import CartDrawer from "../components/CartDrawer";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function Layout({ children, onCartOpen }) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)]">
      <Navbar onCartOpen={onCartOpen} />
      <main className={`flex-1 ${isHome ? "" : "pt-24 md:pt-28"}`}>{children}</main>
      <Footer />
    </div>
  );
}

export default function AppRouter() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Layout onCartOpen={() => setIsCartOpen(true)}>
            <Home />
          </Layout>
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
      ),
    },
    {
      path: "/shop",
      element: (
        <>
          <Layout onCartOpen={() => setIsCartOpen(true)}>
            <Shop />
          </Layout>
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
      ),
    },
    {
      path: "/product/:id",
      element: (
        <>
          <Layout onCartOpen={() => setIsCartOpen(true)}>
            <ProductDetails />
          </Layout>
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
      ),
    },
    {
      path: "/cart",
      element: (
        <>
          <Layout onCartOpen={() => setIsCartOpen(true)}>
            <Cart />
          </Layout>
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
      ),
    },
    {
      path: "/checkout",
      element: (
        <>
          <Layout onCartOpen={() => setIsCartOpen(true)}>
            <Checkout />
          </Layout>
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
      ),
    },
    {
      path: "/track/:id",
      element: (
        <>
          <Layout onCartOpen={() => setIsCartOpen(true)}>
            <OrderTracking />
          </Layout>
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
      ),
    },
    {
      path: "/tracking",
      element: (
        <>
          <Layout onCartOpen={() => setIsCartOpen(true)}>
            <OrderTracking />
          </Layout>
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
      ),
    },
    {
      path: "/about",
      element: (
        <>
          <Layout onCartOpen={() => setIsCartOpen(true)}>
            <About />
          </Layout>
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
      ),
    },
    {
      path: "/values",
      element: (
        <>
          <Layout onCartOpen={() => setIsCartOpen(true)}>
            <Values />
          </Layout>
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}
