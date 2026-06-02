const Grocery = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50 px-4">
      
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center hover:scale-105 transition duration-300">
        
        {/* Title */}
        <h1 className="text-3xl font-extrabold text-orange-600 mb-3">
          🛒 Grocery Store
        </h1>
        
        {/* Subtitle */}
        <p className="text-gray-600 mb-4 text-lg">
          Fresh groceries delivered to your door.
        </p>

        {/* Coming Soon */}
        <p className="text-orange-500 font-semibold text-lg mb-6">
          🚧 We’re launching very soon!
        </p>

        {/* Button */}
        <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:scale-105 hover:from-red-500 hover:to-orange-500 transition duration-300">
          Notify Me 🔔
        </button>

      </div>

    </div>
  );
};

export default Grocery;