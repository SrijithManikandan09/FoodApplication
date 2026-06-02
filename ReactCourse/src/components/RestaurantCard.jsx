const RestaurantCard = ({ restro }) => {
  return (
    <div className="w-72 bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:scale-105 transition duration-300 cursor-pointer">
      
      {/* Image */}
      <div className="relative">
        <img
          className="w-full h-44 object-cover"
          src={restro.image}
          alt={restro.name}
        />

        {/* Rating Badge */}
        <div className="absolute bottom-2 left-2 bg-green-600 text-white text-sm font-semibold px-2 py-1 rounded-md">
          ⭐ {restro.avgRating}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        
        {/* Name */}
        <h3 className="text-lg font-bold text-gray-800 truncate">
          {restro.name}
        </h3>

        {/* Location */}
        <p className="text-gray-500 text-sm mt-1 truncate">
          📍 {restro.locality}
        </p>

        {/* Time */}
        <p className="text-gray-600 text-sm mt-2 font-medium">
          ⏰ {restro.slaString}
        </p>

      </div>
    </div>
  );
};
//Higher Order Component
//Input is RestroCard => RestaurantCArdPromoted
export default RestaurantCard;