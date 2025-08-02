import React from "react";
import { sponsorsData } from "../utils/data";

const Sponsors = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center bg-[linear-gradient(to_bottom,_#e7e0d3_50%,_#f9f6ee_50%)] px-4 py-8 md:py-12">
      <div className="w-full max-w-6xl flex flex-wrap justify-center md:justify-around items-center bg-white rounded-2xl md:rounded-3xl shadow-lg p-4 md:p-6 gap-4 md:gap-8">
        {sponsorsData.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32"
          >
            <img
              src={item.image}
              alt={item.alt}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Sponsors;
