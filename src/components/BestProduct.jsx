import React, { useState } from "react";
import { bestProductData } from "../utils/data";

const BestProduct = ({ addToCart, cartCount }) => {
  const [clickedIndexes, setClickedIndexes] = useState([]);

  const handleAddToCart = (item, index) => {
    if (!clickedIndexes.includes(index)) {
      setClickedIndexes([...clickedIndexes, index]);
      addToCart(item);
    }
  };

  return (
    <section className="w-full flex flex-col items-center justify-center px-4 py-8 md:py-12 bg-[#f9f6ee]">
      <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-brown-600 mb-2 text-center">
        BEST PRODUCTS
      </h2>
      <p className="text-brown-600 font-semibold mb-6">
        Items in cart: {cartCount}
      </p>

      <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {bestProductData.map((item, index) => (
          <div
            key={index}
            className="flex flex-col justify-between bg-white rounded-2xl shadow hover:shadow-lg transition-shadow duration-300"
          >
            <div
              className={`p-4 flex flex-col items-center justify-center gap-2 rounded-2xl transition-colors duration-300 ${
                clickedIndexes.includes(index) ? "bg-[#e7e0d3]" : "bg-white"
              }`}
            >
              <h3 className="text-sm font-semibold">{item.category}</h3>
              <h2 className="text-lg font-bold">{item.brand}</h2>
              <img
                src={item.image}
                alt={item.alt}
                className="w-40 h-40 object-contain"
              />
            </div>
            <div className="flex items-center justify-between px-4 py-2">
              <button
                onClick={() => handleAddToCart(item, index)}
                className="px-3 py-2 rounded-xl bg-white text-sm font-semibold hover:bg-black hover:text-white transition-colors duration-300"
              >
                {clickedIndexes.includes(index) ? "ADDED" : "ADD TO CART"}
              </button>
              <span className="flex items-center gap-2 bg-white rounded-xl px-3 py-2">
                <h3 className="line-through text-gray-500 text-sm">
                  {item.oldPrice}
                </h3>
                <h3 className="text-sm">{item.newPrice}</h3>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestProduct;
