import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-300 mt-16">
      <div className="max-w-[1440px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        
        <div>
          <h1 className="text-xl font-semibold text-gray-800 mb-4">Contact Us</h1>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-2 mb-2">
            <span className="material-symbols-outlined hover:text-gray-500 text-2xl">
              location_on
            </span>
            <p className="text-gray-600">Marshy Hill Estate, Ajah, Lagos State</p>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-2 mb-2">
            <span className="material-symbols-outlined hover:text-gray-500 text-2xl">
              mobile
            </span>
            <p className="text-gray-600">+234 916 763 0409</p>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-2">
            <span className="material-symbols-outlined text-gray-700 text-2xl">
              mark_email_read
            </span>
            <p className="text-gray-600">shola.mujeeb@gmail.com</p>
          </div>
        </div>

        <div>
          <h1 className="text-xl font-semibold text-gray-800 mb-4">Quick Links</h1>
          <ul className="flex flex-col space-y-2">
            <li>
              <Link
                to="/"
                className="text-gray-600 hover:text-gray-500 transition"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="text-gray-600 hover:text-gray-500 transition"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="text-gray-600 hover:text-gray-500 transition"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h1 className="text-xl font-semibold text-gray-800 mb-4">Newsletter</h1>
          <p className="text-gray-600 mb-4">
            Subscribe to stay updated on the latest events and offers.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:w-auto flex-1 px-4 py-2 rounded-lg shadow-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <button className="bg-gray-800 hover:bg-gray-500 text-white px-6 py-2 rounded-lg shadow-md transition">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gray-100 py-4 text-center text-gray-600 text-sm">
        © 2025 Tickets. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;