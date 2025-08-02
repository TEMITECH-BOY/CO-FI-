import React from "react";
import { heroIcons } from "../utils/data";

const Hero = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center px-4 py-8 sm:px-6 md:px-12 lg:px-16 bg-[#e7e0d3]">
      {/* Heading & subheading */}
      <div className="max-w-3xl md:max-w-4xl text-center mb-6 md:mb-8">
        <p className="text-base sm:text-lg md:text-xl font-semibold text-brown-800 mb-2 md:mb-3">
          REDEFINING RITUALS, ONE SIP AT A TIME
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-brown-600">
          ELEVATE YOUR EVERYDAY BREW
        </h1>
      </div>

      {/* Hero image container */}
      <div className="relative w-full max-w-4xl md:max-w-6xl h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px] rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden shadow-lg">
        <img
          src="./Hero-image.jpg"
          alt="Hero"
          className="w-full h-full object-cover"
        />

        {/* Floating icon box */}
        <div className="absolute top-2 sm:top-4 right-2 sm:right-4 flex gap-1 sm:gap-2 bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-1 sm:p-2 shadow-md">
          {heroIcons.map((item, index) => {
            const Icon = item.icon;
            return (
              <span
                key={index}
                className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-brown-800 rounded-lg sm:rounded-xl hover:bg-[#a67c52] transition-colors"
              >
                <Icon className="text-white text-base sm:text-xl" />
              </span>
            );
          })}
        </div>

        {/* Logo bottom left */}
        <img
          src="./logo.png"
          alt="logo"
          className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#e7e0d3] rounded-lg sm:rounded-xl p-0.5 sm:p-1"
        />
      </div>
    </section>
  );
};

export default Hero;
