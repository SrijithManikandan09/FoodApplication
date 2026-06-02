import { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name, email, message);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center px-4 py-10">
      
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* LEFT SIDE */}
        <div className="space-y-5">
          
          <h1 className="text-3xl font-extrabold text-orange-600">
            Contact Us 📞
          </h1>

          <p className="text-gray-600 leading-relaxed">
            We'd love to hear from you! Whether you have a question,
            feedback, or suggestion, feel free to reach out.
          </p>

          {/* Contact Details */}
          <div className="space-y-4 text-gray-700">

            <div>
              <h2 className="font-semibold text-orange-500">📍 Address</h2>
              <p>Bangalore, Karnataka, India</p>
            </div>

            <div>
              <h2 className="font-semibold text-orange-500">📧 Email</h2>
              <p>support@foodify.com</p>
            </div>

            <div>
              <h2 className="font-semibold text-orange-500">📞 Phone</h2>
              <p>+91 77081 23582</p>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE (FORM) */}
        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-800">
            ✉️ Send us a message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-semibold shadow-md hover:scale-105 transition duration-300"
            >
              Send Message 🚀
            </button>

          </form>

          <p className="text-sm text-gray-400 text-center">
            We usually respond within 24 hours 😊
          </p>

        </div>

      </div>

    </div>
  );
};

export default Contact;
