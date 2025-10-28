import { useState } from "react";
import { Link } from "react-router-dom";
import hamburger from "../assets/hamburger.svg";
import close from "../assets/close.svg";

function Navbar({ Class = "bg-white shadow-md z-50" }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col">
      <nav className={`${Class} relative`}>
        <div className="max-w-[1440px] mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/">
            <h1 className="text-2xl font-bold text-primary">TicketApp</h1>
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 md:hidden focus:outline-none"
          >
            {!isOpen ? (
              <img src={hamburger} alt="hamburger svg" className="w-6 h-6" />
            ) : (
              <img src={close} alt="close svg" className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-4">
            <Link
              to="/"
              className="px-4 py-2 text-gray-700 hover:text-primary transition"
            >
              Home
            </Link>

            <Link
              to="/login"
              className="px-4 py-2 text-gray-700 hover:text-primary transition"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="bg-primary px-4 py-2 rounded-lg hover:bg-secondary transition"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full md:hidden px-6 pb-4 flex flex-col space-y-2 bg-white shadow-lg z-40">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary transition"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/login"
              className="text-gray-700 hover:text-primary transition"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="py-2 rounded-lg hover:bg-secondary transition text-gray-700"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
}

export default Navbar;