import { MdAutoStories, MdOutlineAudiotrack } from "react-icons/md";

import { FaVideo } from "react-icons/fa";
import { IoGameControllerSharp } from "react-icons/io5";
import React from "react";

function Category() {
  const categoryCards = [
    { icon: <MdAutoStories />, title: "Stories", sub_title: "200 books" },
    { icon: <MdOutlineAudiotrack />, title: "Audiobook", sub_title: "150 audio" },
    { icon: <IoGameControllerSharp />, title: "Game", sub_title: "100 games" },
    { icon: <FaVideo />, title: "Videos", sub_title: "300 videos" },
  ];

  const bgColors = [
    "bg-yellow-50",
    "bg-purple-50",
    "bg-pink-50",
    "bg-blue-50",
  ];

    const bgIconColors = [
    "bg-yellow-400",
    "bg-purple-400",
    "bg-pink-400",
    "bg-gray-400",
  ];

  return (
    <div className="py-16 ">

      {/* Heading */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-center text-gray-800">
          Explore by Category
        </h1>

        <p className="text-center text-gray-500 mt-3 text-lg">
          Find the perfect content for your little one
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
        {categoryCards.map((card, index) => (
          <div
            key={index}
            className={`flex flex-col items-center justify-center text-center h-[200px] rounded-2xl shadow-md hover:shadow-xl transition duration-300 cursor-pointer ${bgColors[index]}`}
          >
            
            {/* Icon */}
            <div className={`text-3xl text-white  w-14 h-14 flex items-center justify-center rounded-xl mb-3 shadow-md ${bgIconColors[index]}`}>
              {card.icon}
            </div>

            {/* Title */}
            <div className="text-lg font-semibold text-gray-800">
              {card.title}
            </div>

            {/* Subtitle */}
            <div className="text-gray-500 text-sm">
              {card.sub_title}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Category;