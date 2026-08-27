import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import PizzaDetail from "./pages/PizzaDetail";
import Checkout from "./pages/CheckoutPage"; 
import NotFound from "./pages/NotFound"; 
import Panel from "./pages/Panel"; 

export const navigate = (to) => {
  window.history.pushState({}, "", to);
  const navEvent = new PopStateEvent("popstate");
  window.dispatchEvent(navEvent);
};

export default function Router({ openCart }) {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const onLocationChange = () => {
      setCurrentPath(window.location.pathname);
      window.scrollTo(0, 0); 
    };
    window.addEventListener("popstate", onLocationChange);
    return () => window.removeEventListener("popstate", onLocationChange);
  }, []);

  let PageComponent;

  if (currentPath === "/") {
    PageComponent = <Home />; 
  } else if (currentPath.startsWith("/pizza/")) {
    PageComponent = <PizzaDetail />;
  } else if (currentPath === "/checkout") {
    PageComponent = <Checkout />;
  } else if (currentPath === "/panel" || currentPath.startsWith("/panel")) {
    PageComponent = <Panel />;
  } else {
    PageComponent = <NotFound />;
  }

  return (
    <div>
      <Header onCart={openCart} />
      {PageComponent}
    </div>
  );
}
