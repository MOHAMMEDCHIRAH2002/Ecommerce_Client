import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          ShopCOD
        </Link>
        <div className="flex gap-6">
          <Link to="/" className="text-gray-700 hover:text-indigo-600">
            Home
          </Link>
          <Link to="/shop" className="text-gray-700 hover:text-indigo-600">
            Shop
          </Link>
          <Link to="/cart" className="text-gray-700 hover:text-indigo-600">
            Cart
          </Link>
          <Link to="/tracking" className="text-gray-700 hover:text-indigo-600">
            Track Order
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
