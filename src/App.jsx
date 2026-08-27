import { useState } from "react";
import Router from "./router";
import CartSidebar from "./components/CartSidebar";
import "./App.css";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <Router openCart={() => setIsCartOpen(true)} />
      
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

export default App;
