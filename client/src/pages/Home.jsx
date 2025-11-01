const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Welcome to the Shop
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover amazing cosmetics and food products with Cash on Delivery
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="/shop"
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Start Shopping
            </a>
            <a
              href="/tracking"
              className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg hover:bg-gray-300 transition"
            >
              Track Order
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
