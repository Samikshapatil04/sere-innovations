

import React from "react";

const problems = [
  "High dependency on hatcheries",
  "Increasing costs",
  "Low productivity",
];

const Problems = () => {
  return (
    <section className="py-16 px-6 bg-green-50 text-center">
      <h2 className="text-2xl font-bold mb-10 animate-fadeIn">
        Problems Farmers Face
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {problems.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 animate-fadeIn"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Problems;