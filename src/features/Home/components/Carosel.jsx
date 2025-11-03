import React, { useState } from "react";
import Parts from "../../../assets/Parts.png";
import Spare from "../../../assets/Spare.png";
import Clean from "../../../assets/Clean.png";
import { BsChevronCompactLeft, BsChevronCompactRight } from "react-icons/bs";
import { RxDotFilled } from "react-icons/rx";

const Carousel = () => {
  const slides = [
    {
      title: "LIMITED TIME",
      subtitle: "Up to 25% off on Spare Parts",
      desc: "Genuine automotive & machinery parts — quality guaranteed. Grab fast-moving essentials today.",
      btn: "Shop now",
      img: Spare,
      bg: "bg-red-600",
    },
    {
      title: "NEW ARRIVALS",
      subtitle: "Exclusive Engine Components",
      desc: "Keep your machines running smoothly with top-quality spare parts and accessories.",
      btn: "Explore Now",
      img: Parts,
      bg: "bg-blue-600",
    },
    {
      title: "CLEANING PRODUCTS",
      subtitle: "Fresh Tools & Solutions",
      desc: "Top-grade cleaning accessories and products to keep your workspace spotless.",
      btn: "Shop now",
      img: Clean,
      bg: "bg-green-600",
    },
  ];

  const [currentIndex, SetIndex] = useState(0);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    SetIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    SetIndex(newIndex);
  };

  return (
   <div className="max-w h-[400px] mx-10 py-8 px-4 relative group ">
  {/* Background */}
  <div className="w-full h-full rounded-2xl bg-center bg-cover duration-500 bg-red-700"></div>

  {/* Overlay Content */}
  <div className="absolute inset-0 flex justify-between items-center px-8 text-white rounded-2xl z-0">
    

    <div className="flex flex-col items-start ml-5">
      <h3 className="text-yellow-300 font-semibold uppercase">
        {slides[currentIndex].title}
      </h3>
      <h2 className="text-3xl md:text-4xl font-bold mt-2">
        {slides[currentIndex].subtitle}
      </h2>
      <p className="text-sm md:text-base mt-2 max-w-md">
        {slides[currentIndex].desc}
      </p>
      <button className="mt-4 bg-white text-black px-5 py-2 rounded-lg hover:bg-gray-200 transition">
        {slides[currentIndex].btn}
      </button>
    </div>

    {/* Right Image Section */}
    <div className="w-1/2 flex justify-end">
      <img
        src={slides[currentIndex].img}
        alt=""
        className="w-72 h-60 object-contain drop-shadow-lg mr-10"
      />
    </div>
  </div>



      
      {/* Left Arrow */}
      <div
        className="hidden group-hover:block absolute top-1/2 left-5 transform -translate-y-1/2 
                   text-2xl rounded-full p-2 bg-black/40 text-white cursor-pointer hover:bg-black/60"
        onClick={prevSlide}
      >
        <BsChevronCompactLeft size={30} />
      </div>

      {/* Right Arrow */}
      <div
        className="hidden group-hover:block absolute top-1/2 right-5 transform -translate-y-1/2 
                   text-2xl rounded-full p-2 bg-black/40 text-white cursor-pointer hover:bg-black/60"
        onClick={nextSlide}
      >
        <BsChevronCompactRight size={30} />
      </div>

      {/* Dots */}
      <div className="flex justify-center py-4 z-10">
        {slides.map((_, slideIndex) => (
          <div
            key={slideIndex}
            onClick={() => SetIndex(slideIndex)}
            className={`text-2xl cursor-pointer transition ${
              currentIndex === slideIndex ? "text-black" : "text-gray-400"
            }`}
          >
            <RxDotFilled />
          </div>
        ))}
      </div>
    </div>

    



  );
};

export default Carousel;
