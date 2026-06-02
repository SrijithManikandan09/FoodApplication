const AboutShimmer = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-12 px-4 animate-pulse">
      
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        
        {/* Title */}
        <div className="h-10 w-2/3 bg-gray-300 rounded mb-6"></div>

        {/* Paragraph */}
        <div className="space-y-3 mb-6">
          <div className="h-4 bg-gray-300 rounded"></div>
          <div className="h-4 bg-gray-300 rounded"></div>
          <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
        </div>

        {/* Section */}
        <div className="h-6 w-1/3 bg-gray-300 rounded mb-4"></div>

        <div className="space-y-3 mb-6">
          <div className="h-4 bg-gray-300 rounded"></div>
          <div className="h-4 bg-gray-300 rounded"></div>
        </div>

        {/* Section */}
        <div className="h-6 w-1/3 bg-gray-300 rounded mb-4"></div>

        <div className="space-y-3">
          <div className="h-4 bg-gray-300 rounded"></div>
          <div className="h-4 w-2/3 bg-gray-300 rounded"></div>
        </div>

      </div>
    </div>
  );
};

export default AboutShimmer;