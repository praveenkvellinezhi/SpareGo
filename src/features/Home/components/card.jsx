import React from "react";
import Clean from "../../../assets/cleaning.jpg"
import Engine from "../../../assets/Engine.jpg"
import Watches from "../../../assets/Watches.jpg"

const CardSection = () => {
  const cards = [
    {
      img: Engine,
      title: "Spare Parts Store",
      desc: "From automotive components to machinery spares, find genuine, durable parts to keep your machines running smoothly.",
      btn: "Explore parts →",
    },
    {
      img: Clean,
      title: "Cleaning & Home Appliances",
      desc: "Upgrade your home with innovative cleaning tools and energy-efficient appliances designed to make life easier.",
      btn: "Shop now →",
    },
    {
      img: Watches,
      title: "Watches Store",
      desc: "Discover timeless elegance and modern designs from trusted watchmakers. For every style, occasion, and collection.",
      btn: "Explore Watches →",
    },
  ];

  return (
    <div className="bg-gray-100 py-10  mt-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  justify-items-center">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-xl w-[280px] h-auto p-5 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition"
          >
            {/* Image box */}
            <div className="bg-white rounded-lg w-full h-[140px] flex items-center justify-center">
              <img
                src={card.img}
                alt={card.title}
                className="object-cover w-full h-full rounded "
              />
            </div>

            {/* Text */}
            <h3 className="text-white text-lg font-semibold mt-4">
              {card.title}
            </h3>
            <p className="text-gray-300 text-sm mt-2">{card.desc}</p>

            {/* Button */}
            <button className="mt-4 bg-red-500 text-white font-semibold py-2 px-5 rounded-md hover:bg-red-600 transition">
              {card.btn}
            </button>
          </div>
        ))}
      </div>
      <div>
        <h1 className ="text-red-600 font-bold text-4xl text-center mt-6">Four Specialized Stores. One <br /> Easy Access.</h1>
        <p className="text-center m-4">Why search across multiple platforms when everything you need is under one roof? Our platform offers you a reliable, quality-assured, and convenient shopping experience across specialized stores. Whether you’re fixing, upgrading, styling, or cleaning — we bring the best of every category together.</p>
      </div>







    </div>
  );
};

export default CardSection;
