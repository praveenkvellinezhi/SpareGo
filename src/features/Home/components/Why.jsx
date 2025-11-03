import React from "react";
import { FaStore, FaMedal, FaShippingFast, FaLock } from "react-icons/fa";

const ChooseUs = () => {
  const features = [
    {
      icon: <FaStore size={30} className="text-red-600" />,
      title: "All-In-One Access",
      desc: "Your stores, one login",
    },
    {
      icon: <FaMedal size={30} className="text-red-600" />,
      title: "Trusted Quality",
      desc: "Verified products from reliable sources",
    },
    {
      icon: <FaShippingFast size={30} className="text-red-600" />,
      title: "Fast Shipping",
      desc: "Speedy and safe delivery nationwide",
    },
    {
      icon: <FaLock size={30} className="text-red-600" />,
      title: "Secure Payments",
      desc: "Shop with confidence",
    },
  ];

  return (
    <div className="bg-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center">
        {features.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center space-y-3 transition-transform duration-300 hover:scale-105"
          >
            {/* Icon Circle */}
            <div className="bg-gray-100 p-4 rounded-2xl shadow-sm">
              {item.icon}
            </div>

            {/* Text */}
            <h3 className="font-semibold text-lg">{item.title}</h3>
            <p className="text-gray-500 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseUs;
