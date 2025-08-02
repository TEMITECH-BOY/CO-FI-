import React from "react";

const Cart = ({ cartItems, removeFromCart }) => {
  // Calculate total price
  const total = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.newPrice),
    0
  );

  return (
    <section className="w-full max-w-md bg-[#f9f6ee] p-6 rounded-2xl shadow-lg mx-auto mt-6">
      <h2 className="text-xl font-bold text-brown-600 mb-4">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-white p-3 rounded-xl shadow"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-12 h-12 object-contain rounded"
                />
                <div>
                  <h3 className="text-sm font-semibold">{item.brand}</h3>
                  <p className="text-xs text-gray-500">{item.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold">{item.newPrice}</span>
                <button
                  onClick={() => removeFromCart(index)}
                  className="text-red-600 hover:text-red-800 text-lg font-bold"
                >
                  &times;
                </button>
              </div>
            </div>
          ))}
          <div className="flex justify-between items-center border-t pt-4 mt-2">
            <span className="font-semibold">Total:</span>
            <span className="font-semibold">{total.toFixed(2)}</span>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;
