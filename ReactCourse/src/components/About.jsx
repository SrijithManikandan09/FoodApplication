import User from "./User";
import UserClass from "./UserClass";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-12 px-4">
      
      {/* Container */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center text-orange-600 mb-6">
          About Foodify 🍔
        </h1>

        {/* Intro */}
        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          Welcome to <strong className="text-orange-600">Foodify</strong>, your one-stop destination for
          discovering the best food around you. Whether you're craving street
          snacks, fine dining, or quick bites, Foodify helps you find it all in
          seconds.
        </p>

        {/* Mission */}
        <h2 className="text-2xl font-bold text-orange-500 mb-2">
          🚀 Our Mission
        </h2>
        <p className="text-gray-600 mb-6">
          Our mission is simple — to make food discovery easy, fast, and
          enjoyable. We aim to connect people with their favorite restaurants and
          help them explore new cuisines effortlessly.
        </p>

        {/* Offer */}
        <h2 className="text-2xl font-bold text-orange-500 mb-2">
          🔥 What We Offer
        </h2>
        <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
          <li>🍽️ Browse restaurants near you</li>
          <li>📍 Location-based suggestions</li>
          <li>⭐ Ratings & reviews</li>
          <li>⚡ Fast and responsive UI</li>
        </ul>

        {/* Why */}
        <h2 className="text-2xl font-bold text-orange-500 mb-2">
          💡 Why Foodify?
        </h2>
        <p className="text-gray-600 mb-6">
          Foodify is built with a focus on simplicity and performance. No clutter,
          no confusion — just food, fast.
        </p>

        {/* Developer */}
        <h2 className="text-2xl font-bold text-orange-500 mb-2">
          👨‍💻 About the Developer
        </h2>
        <p className="text-gray-600 mb-6">
          Hi, I’m <strong className="text-orange-600">Srijith</strong>, a passionate Front-End Developer
          building Foodify as part of my learning journey. This project helps me
          explore React, APIs, and real-world UI/UX principles.
        </p>

        {/* Footer Text */}
        <p className="text-center text-sm text-gray-400 mt-8">
          Made with ❤️ and 😋 using React
        </p>

      </div>
    </div>
  );
};

export default About;