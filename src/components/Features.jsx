

import React from "react";
import { FaLeaf, FaCog, FaTemperatureHigh } from "react-icons/fa";

const features = [
  {
    icon: <FaLeaf className="text-green-600 text-3xl mb-3" />,
    title: "Eco Friendly",
  },
  {
    icon: <FaCog className="text-green-600 text-3xl mb-3" />,
    title: "Automatic System",
  },
  {
    icon: <FaTemperatureHigh className="text-green-600 text-3xl mb-3" />,
    title: "Temp Control",
  },
];

const Features = () => {
  return (
    <section className="py-16 px-6 text-center">
      <h2 className="text-2xl font-bold mb-10 animate-fadeIn">Features</h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 animate-fadeIn flex flex-col items-center"
          >
            {item.icon}
            <p className="font-medium">{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;