import Category from "./Category";
import { FaStar } from "react-icons/fa6";
import React from "react";

function Home() {
  return (
    <>
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-50 to-pink-50 flex items-center">
      
      {/* Left Section */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-12 lg:px-20">

        {/* Badge */}
        <div className="bg-purple-100 text-purple-600 w-fit px-5 py-2 rounded-full text-sm font-medium mb-6 shadow-sm flex items-center gap-3">
          <span><FaStar className="text-yellow-500"/></span>  For kids aged 4–10
        </div>

        {/* Heading */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Fun Learning
          </h1>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mt-1">
            <span className="text-red-400">Stories</span>{" "}
            <span className="text-gray-800">For Kids</span>
          </h1>

          {/* Paragraph */}
          <p className="text-gray-500 text-lg max-w-md mt-5 leading-relaxed">
            Embark on magical adventures that teach, inspire, and entertain.
            Safe, ad-free storytelling designed for curious minds.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-8">
          <button className="bg-purple-500 hover:bg-purple-600 transition text-white px-8 py-3 rounded-full text-md font-medium shadow-md">
            Start Reading
          </button>

          <button className="border-2 border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white transition px-8 py-3 rounded-full text-md font-medium">
            Watch Demo
          </button>
        </div>
      </div>

      {/* Right Section */}
      <div className="hidden lg:flex w-1/2 items-center justify-center p-10">
        <img
          src="src/assets/kidsImage.PNG"
          alt="kids learning"
          className="h-[480px] rounded-3xl shadow-2xl border-8 border-white hover:scale-105 transition duration-300"
        />
      </div>

    </div>
    <Category/>

    </>
  );
}

export default Home;