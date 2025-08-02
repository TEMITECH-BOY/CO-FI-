import React from "react";
import { PiCoffee } from "react-icons/pi";

const Quote = () => {
  return (
    <section className="w-full flex items-center justify-center px-4 py-12 md:py-20 bg-[#f3e7d7]">
      <div className="flex flex-col md:flex-row items-center justify-around max-w-5xl rounded-2xl md:rounded-3xl bg-[#C0AE90] p-6 md:p-8 lg:p-12 text-center md:text-left gap-4 md:gap-8">
        <PiCoffee className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 text-brown-800" />

        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-brown-800 max-w-2xl">
          WHEN CULTURE MEETS COFFEE, MAGIC HAPPENS. CRAFTED FOR SLOW MORNINGS,
          BIG IDEAS AND THOUGHTFUL MOMENTS.
        </h2>
      </div>
    </section>
  );
};

export default Quote;
