import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [isOpen, setOpen] = useState(false);

  return (
    <header className="w-full py-5 border-b">
      <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center">

        <img src="/imgs/Logo.png" alt="logo" className="w-[120px]" />

        <nav className="hidden md:flex gap-10">
          <ul className="flex gap-10 text-gray-600">
            <li><Link to="/about" className="hover:text-red-500">About</Link></li>
            <li><Link to="/features" className="hover:text-red-500">Features</Link></li>
            <li><Link to="/pricing" className="hover:text-red-500">Pricing</Link></li>
            <li><Link to="/testimonials" className="hover:text-red-500">Testimonials</Link></li>
            <li><Link to="/help" className="hover:text-red-500">Help</Link></li>
          </ul>
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <a href="#" className="text-gray-700 hover:text-red-500">Sign In</a>
          <button className="px-6 py-2 rounded-full border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition">
            Sign Up
          </button>
        </div>

        <button className="md:hidden text-2xl" onClick={() => setOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {isOpen && (
        <div className="md:hidden px-6 pb-5">
          <ul className="flex flex-col gap-4 text-gray-700">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/features">Features</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
            <li><Link to="/help">Help</Link></li>
          </ul>
        </div>
      )}
    </header>
  );
}