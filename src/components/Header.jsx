import React from "react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-6 py-6">
      <nav className="flex items-center justify-between w-full max-w-5xl rounded-full px-6 py-3 bg-white/10 backdrop-blur-sm">
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative w-6 h-6 flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-tr from-blue-600 to-indigo-400 group-hover:rotate-180 transition-transform duration-700">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <span className="font-semibold text-sm tracking-tight text-white">
            Nebula Films
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-xs font-medium text-white">
          <li><a href="#work" className="hover:text-gray-300 transition-colors">Work</a></li>
          <li><a href="#process" className="hover:text-gray-300 transition-colors">Process</a></li>
          <li><a href="#about" className="hover:text-gray-300 transition-colors">About</a></li>
        </ul>

        <div className="flex items-center gap-4">
          <button className="text-xs font-medium text-white hover:text-gray-300 transition-colors">Login</button>
          <button className="text-xs font-medium px-4 py-2 rounded-full bg-white text-black hover:bg-slate-200 transition">
            Sign up
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
