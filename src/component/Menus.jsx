import React from "react";

function Menus() {
  return (
    <div className="w-full h-[70px] bg-white shadow-md flex items-center justify-between px-6 md:px-12 lg:px-20 sticky top-0 z-50">
      
      {/* Logo */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Al <span className="text-red-400">Qaswa</span>
        </h1>
      </div>

      {/* Menu Links */}
      <div className="hidden md:flex gap-8 text-gray-600 font-medium">
        <a href="#" className="hover:text-purple-500 transition">
          Stories
        </a>
        <a href="#" className="hover:text-purple-500 transition">
          Game
        </a>
        <a href="#" className="hover:text-purple-500 transition">
          Videos
        </a>
        <a href="#" className="hover:text-purple-500 transition">
          Parents
        </a>
      </div>

      {/* Button */}
      <div>
        <button className="bg-red-400 hover:bg-red-500 transition text-white px-6 py-2 rounded-full shadow-md font-semibold text-sm">
          Free Trial
        </button>
      </div>
    </div>
  );
}

export default Menus;