import React from "react";

function Footer() {
  return (
    <div className="w-full bg-black text-white py-14 px-6 md:px-16">
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Logo Section */}
        <div>
          <h1 className="text-2xl font-bold">
            Al <span className="text-red-400">Qaswa</span>
          </h1>

          <p className="text-gray-400 text-sm max-w-sm mt-5 leading-relaxed">
            Making learning fun and safe for children everywhere through magical
            storytelling and interactive games.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h1 className="text-lg font-semibold mb-4">Explore</h1>

          <div className="flex flex-col gap-2 text-gray-400 text-sm">
            <a href="#" className="hover:text-white transition">All Stories</a>
            <a href="#" className="hover:text-white transition">Learning Games</a>
            <a href="#" className="hover:text-white transition">Audiobooks</a>
            <a href="#" className="hover:text-white transition">Educational Videos</a>
          </div>
        </div>

        {/* About */}
        <div>
          <h1 className="text-lg font-semibold mb-4">About</h1>

          <div className="flex flex-col gap-2 text-gray-400 text-sm">
            <a href="#" className="hover:text-white transition">For Parents</a>
            <a href="#" className="hover:text-white transition">Pricing</a>
            <a href="#" className="hover:text-white transition">About Us</a>
            <a href="#" className="hover:text-white transition">Contact Support</a>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h1 className="text-lg font-semibold mb-4">Stay Updated</h1>

          <p className="text-gray-400 text-sm mb-4">
            Get the latest stories and updates.
          </p>

          <div className="flex items-center bg-gray-800 rounded-full overflow-hidden">
            <input
              type="email"
              placeholder="Parent's Email"
              className="bg-transparent px-4 py-2 text-sm outline-none flex-1 text-white"
            />

            <button className="bg-red-400 hover:bg-red-500 transition px-5 py-2 text-sm font-semibold">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
        © 2026 Al Qaswa. All rights reserved.
      </div>

    </div>
  );
}

export default Footer;