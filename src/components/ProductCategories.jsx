import React from "react";
import { LuDonut } from "react-icons/lu";
import { GiCoffeeBeans } from "react-icons/gi";
import { productCategories } from "../utils/data";

const ProductCategories = () => {
  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-center bg-[#392b2e] px-4 py-12 md:py-20">
      {/* Left: categories list + icons */}
      <div className="flex flex-col items-center text-white max-w-md md:max-w-lg w-full md:w-1/2 px-4 md:px-6 lg:px-8">
      

        {/* Categories */}
        <div className="w-full flex flex-col gap-6 md:gap-8">
          {productCategories.map((item, idx) => (
            <div key={idx} className="border-b border-[#C0AE90] pb-4">
              <h2 className="text-lg sm:text-xl font-bold mb-2">
                {item.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right: image */}
      <div className="mt-8 md:mt-0 md:ml-8 flex-shrink-0 w-full md:w-1/2 max-w-md md:max-w-none flex justify-center">
        <img
          src="/CoffeeSour.webp"
          alt="CoffeeSour"
          className="rounded-2xl md:rounded-3xl w-full h-auto object-cover max-h-[400px] md:max-h-[500px]"
        />
      </div>
    </section>
  );
};

export default ProductCategories;
