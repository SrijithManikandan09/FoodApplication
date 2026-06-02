import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-16">
      
      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        
        {/* Logo / Description */}
        <div>
          <h2 className="text-2xl font-bold text-orange-600 mb-2">
            Foodify
          </h2>
          <p className="text-gray-600">
            Delivering your favorite food fast & fresh 🍕
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-orange-500 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <Link to="/" className="hover:text-orange-500 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/aboutus" className="hover:text-orange-500 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-orange-500 transition">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-orange-500 transition">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-orange-500 mb-3">
            Contact
          </h3>
          <p className="text-gray-600">📧 foodify@gmail.com</p>
          <p className="text-gray-600">📞 +91 7708123582</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Foodify. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;
