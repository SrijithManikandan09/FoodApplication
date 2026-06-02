const Shimmer = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      <div className="flex flex-wrap justify-center gap-6">
        
        {Array(12)
          .fill("")
          .map((_, index) => (
            <div
              key={index}
              className="w-72 bg-white rounded-xl shadow-md overflow-hidden animate-pulse"
            >
              
              {/* Image Skeleton */}
              <div className="h-40 bg-gray-300"></div>

              {/* Content Skeleton */}
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                <div className="h-3 bg-gray-300 rounded w-1/3"></div>
              </div>

            </div>
          ))}
          
      </div>

    </div>
  );
};

export default Shimmer;