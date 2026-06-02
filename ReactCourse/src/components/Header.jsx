import logo from "../assets/Foodify.png";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [login, setLogin] = useState("Login");

  return (
    <div className="flex justify-between items-center px-8 py-4 bg-white shadow-md sticky top-0 z-50">
      
      {/* Logo */}
      <Link to="/">
        <img
          src={logo}
          alt="Foodify Logo"
          className="w-44 hover:scale-105 transition duration-300"
        />
      </Link>

      {/* Nav Items */}
      <ul className="flex items-center gap-6 text-lg font-medium text-gray-700">
        
        <li>
          <Link
            to="/"
            className="hover:text-orange-500 transition"
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/aboutus"
            className="hover:text-orange-500 transition"
          >
            About Us
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            className="hover:text-orange-500 transition"
          >
            Contact Us
          </Link>
        </li>

        <li>
          <Link
            to="/cart"
            className="hover:text-orange-500 transition"
          >
            Cart
          </Link>
        </li>

        <li>
          <Link
            to="/grocery"
            className="hover:text-orange-500 transition"
          >
            Grocery
          </Link>
        </li>

        {/* Login Button */}
        <li>
          <button
            onClick={() =>
              setLogin(login === "Login" ? "Logout" : "Login")
            }
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg hover:scale-105 hover:from-red-500 hover:to-orange-500 transition duration-300 shadow-md"
          >
            {login}
          </button>
        </li>

      </ul>
    </div>
  );
};

export default Header;