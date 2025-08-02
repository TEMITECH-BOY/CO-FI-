import React from "react";

const Promo = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center px-4 md:px-32 py-16 md:py-32 bg-[#C0AE90]">
      <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-[#392B2E] text-center mb-6 md:mb-8 max-w-xl md:max-w-2xl">
        BUY 10 DRINKS, <span className="font-bold">GET 1 FREE</span>
      </h1>

      <p className="text-base sm:text-lg md:text-xl text-[#281B0B] font-semibold text-center max-w-xl md:max-w-2xl mb-8 md:mb-12">
        EVERY HANDCRAFTED DRINK EARNS YOU A BEAN. COLLECT 10 BEANS AND YOUR NEXT
        ONE IS FREE — BECAUSE LOYALTY SHOULD TASTE LIKE REWARD.
      </p>

      <button className="bg-[#281B0B] px-6 md:px-8 py-3 md:py-4 rounded-2xl">
        <h2 className="text-[#C0AE90] text-lg md:text-2xl font-semibold tracking-widest">
          JOIN THE CLUB
        </h2>
      </button>
    </section>
  );
};

export default Promo;
