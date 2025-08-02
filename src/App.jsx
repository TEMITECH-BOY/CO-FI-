import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Sponsors from "./components/Sponsors";
import BestProduct from "./components/BestProduct";
import Quote from "./components/Quote";
import ProductCategories from "./components/ProductCategories";
import Food from "./components/Food";
import Experience from "./components/Experience";
import Promo from "./components/Promo";
import Footer from "./components/Footer";
import Cart from "./components/Cart";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
  };

  const removeFromCart = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <>
      <main className="w-full flex flex-col items-center justify-center">
        <Navbar
          cartCount={cartItems.length}
          onCartClick={() => setShowCart(!showCart)}
        />

        {/* ✅ Only show when user clicks cart */}
        {showCart && (
          <Cart cartItems={cartItems} removeFromCart={removeFromCart} />
        )}

        <Hero />
        <Sponsors />
        <BestProduct addToCart={addToCart} />
        <Quote />
        <ProductCategories />
        <Food />
        <Experience />
        <Promo />
        <Footer />
      </main>
    </>
  );
}

export default App;
