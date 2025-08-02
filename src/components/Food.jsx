import React from "react";
import { foodData } from "../utils/data";

const Food = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center px-4 py-12 md:py-20 bg-[#e7e0d3]">
      <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 text-center">
        BREW. PAIR. ENJOY.
      </h2>

      <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {foodData.map((item, index) => (
          <div key={index} className="w-full">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-56 sm:h-64 md:h-72 object-cover rounded-2xl shadow hover:shadow-lg transition-shadow duration-300"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Food;
