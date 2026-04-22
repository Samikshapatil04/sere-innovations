

import React from "react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-gradient-to-r from-emerald-600 to-green-500 shadow-md px-4 md:px-6 py-3 md:py-4 flex justify-between items-center hover:opacity-90 transition">

  <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white tracking-wide whitespace-nowrap">
    Sere Innovations
  </h1>

  <button className="bg-white text-green-700 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-lg hover:bg-gray-100 transition font-medium shadow text-sm sm:text-base">
    Contact
  </button>

</nav>
  );
};

export default Navbar;