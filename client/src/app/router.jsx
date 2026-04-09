import { useState } from "react";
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
import CartDrawer from "../components/CartDrawer";

const Layout = ({ children, onCartOpen }) => (
  <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--bg-primary)" }}>
    <Navbar onCartOpen={onCartOpen} />
    {/* Navbar is position:fixed at 60px height — pages handle their own top offset */}
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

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
      ) 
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
      ) 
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
      ) 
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
      ) 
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
      ) 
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
      ) 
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
      ) 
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
      ) 
    },
  ]);

  return <RouterProvider router={router} />;
}
