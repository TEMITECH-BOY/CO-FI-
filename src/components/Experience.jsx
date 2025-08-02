import React from "react";


const Experience = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center px-4 md:px-32 py-12 md:py-24 bg-[#3F6C56] gap-8">
      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl md:text-6xl font-bold text-[#89C1A7] text-center md: mb-6 md:mb-0">
        SIPS WORTH SHARING
      </h1>

      {/* Image */}
      <img
        src="./pour-coffee.avif"
        alt="coffee-pour"
        className="w-64 sm:w-80 md:w-[400px] h-auto md:h-[500px] rounded-2xl md:rounded-4xl mb-6"
      />

      {/* Quote box */}
      <div className="w-full max-w-xs sm:max-w-md md:w-[400px] bg-[#392b2e]/60 backdrop-blur-md p-4 sm:p-6 md:p-8 rounded-2xl text-white mb-6">
        <p className="text-base sm:text-lg md:text-xl font-semibold text-left">
          BECAUSE GREAT COFFEE ISN'T JUST A DRINK – IT'S A SHARED EXPERIENCE.
        </p>
      </div>

    </section>
  );
};

export default Experience;
