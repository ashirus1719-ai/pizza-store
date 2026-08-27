import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { addItem, minusItem } from "../redux/cartSlice";
import "../styles/PizzaDetaid.css";

import mocharella from "../assets/moch.png";
import chedder from "../assets/chedder.png";
import chicken from "../assets/chicken.png";
import SyrnyiBortic from "../assets/bortic.png";

const API_BASE_URL = "https://pizza-api-pj4j.onrender.com";
const API_URL = `${API_BASE_URL}/api/v1/pizzas`;

const getImageUrl = (url) => {
  if (!url) return "";
  return url.startsWith("http") ? url : `${API_BASE_URL}${url}`;
};

const isTrue = (val) => val === true || val === "true" || val === 1 || val === "1";

const SIZES = [
  { id: "small", label: "Маленькая", cm: 25, weight: 380, priceOffset: 0 },
  { id: "medium", label: "Средняя", cm: 30, weight: 520, priceOffset: 150 },
  { id: "large", label: "Большая", cm: 35, weight: 680, priceOffset: 300 },
];

const DOUGH_TYPES = [
  { id: "traditional", label: "Традиционное" },
  { id: "thin", label: "Тонкое" },
];

const EXTRA_INGREDIENTS = [
  { id: "cheese_crust", name: "Сырный бортик", price: 179, image: SyrnyiBortic },
  { id: "mozzarella", name: "Сливочная моцарелла", price: 79, image: mocharella },
  { id: "cheddar_parmesan", name: "Сыры чеддер и пармезан", price: 79, image: chedder },
  { id: "chicken", name: "Нежный цыпленок", price: 79, image: chicken },
];

function PizzaDetail() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const pathParts = window.location.pathname.split('/');
  const id = pathParts[pathParts.length - 1];

  const [pizza, setPizza] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [isError, setIsError] = useState(false);
  
  const [selectedSize, setSelectedSize] = useState("small");
  const [selectedDough, setSelectedDough] = useState("traditional");
  const [selectedIngredients, setSelectedIngredients] = useState(["mozzarella"]);

  useEffect(() => {
    const fetchPizzaData = async () => {
      try {
        const response = await axios.get(API_URL);
        const allPizzas = response.data;

        const currentPizza = allPizzas.find((p) => String(p.id) === String(id));
        
        if (currentPizza) {
          setPizza(currentPizza);
          const recs = allPizzas.filter((p) => String(p.id) !== String(id)).slice(0, 4);
          setRecommendations(recs);
        } else {
          setIsError(true);
        }
      } catch (error) {
        console.error("Ошибка при загрузке данных:", error);
        setIsError(true);
      }
    };

    fetchPizzaData();
  }, [id]);

  const currentSizeObj = SIZES.find((s) => s.id === selectedSize);
  const currentDoughObj = DOUGH_TYPES.find((d) => d.id === selectedDough);

  const calculateTotal = () => {
    let total = pizza ? Number(pizza.price) : 0;
    total += currentSizeObj.priceOffset;
    selectedIngredients.forEach((ingId) => {
      const ing = EXTRA_INGREDIENTS.find((item) => item.id === ingId);
      if (ing) total += ing.price;
    });
    return total;
  };

  const toggleIngredient = (ingId) => {
    setSelectedIngredients((prev) =>
      prev.includes(ingId) ? prev.filter((item) => item !== ingId) : [...prev, ingId]
    );
  };

  const handleAddCustomToCart = () => {
    const totalPrice = calculateTotal();
    const cartId = `custom_${pizza.id}_${selectedSize}_${selectedDough}_${selectedIngredients.sort().join('-')}`;
    
    const item = {
      cartId,
      id: pizza.id,
      title: pizza.title,
      price: totalPrice,
      imageUrl: getImageUrl(pizza.imageUrl),
      type: currentDoughObj.label,
      size: currentSizeObj.cm,
    };
    dispatch(addItem(item));
  };

  const handleAddRecToCart = (rec) => {
    const item = {
      cartId: `home_${rec.id}`,
      id: rec.id,
      title: rec.title,
      price: rec.price,
      imageUrl: getImageUrl(rec.imageUrl),
      type: "Традиционное",
      size: 30,
    };
    dispatch(addItem(item));
  };

  const handleMinusRecFromCart = (recId) => {
    dispatch(minusItem(`home_${recId}`));
  };

  if (isError) {
    return <div className="pizza-detail-page">Пицца не найдена или произошла ошибка загрузки.</div>;
  }

  if (!pizza) {
    return (
      <div className="pizza-detail-page">
        <h2>Загрузка пиццы... (подождите, сервер на Render.com может просыпаться до 60 секунд)</h2>
      </div>
    );
  }

  return (
    <div className="pizza-detail-page">
      <nav className="breadcrumbs">
        <span>Главная</span> / <span>Пиццы</span> / <span className="active">{pizza.title}</span>
      </nav>

      <div className="product-main">
        <div className="product-image-wrapper">
          <img
            src={getImageUrl(pizza.imageUrl)}
            alt={pizza.title}
            className="product-image"
          />
        </div>

        <div className="product-info">
          <h1 className="product-title">{pizza.title}</h1>
          <p className="product-meta">
            {currentSizeObj.cm} см, {currentDoughObj.label.toLowerCase()} тесто, {currentSizeObj.weight} г
          </p>

          <div className="segment-control">
            {SIZES.map((size) => (
              <button
                key={size.id}
                className={`segment-btn ${selectedSize === size.id ? "active" : ""}`}
                onClick={() => setSelectedSize(size.id)}
              >
                {size.label}
              </button>
            ))}
          </div>

          <div className="segment-control">
            {DOUGH_TYPES.map((dough) => (
              <button
                key={dough.id}
                className={`segment-btn ${selectedDough === dough.id ? "active" : ""}`}
                onClick={() => setSelectedDough(dough.id)}
              >
                {dough.label}
              </button>
            ))}
          </div>

          <div className="ingredients-section">
            <h3>Добавить в пиццу</h3>
            <div className="ingredients-grid">
              {EXTRA_INGREDIENTS.map((ing) => {
                const isSelected = selectedIngredients.includes(ing.id);
                return (
                  <div
                    key={ing.id}
                    className={`ingredient-card ${isSelected ? "selected" : ""}`}
                    onClick={() => toggleIngredient(ing.id)}
                  >
                    <div className="ingredient-image-wrapper">
                      <img src={ing.image} alt={ing.name} className="ingredient-image" />
                    </div>
                    <div className="ingredient-info">
                      <span className="ingredient-name">{ing.name}</span>
                      <span className="ingredient-price">{ing.price} ₽</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button className="add-to-cart-btn" onClick={handleAddCustomToCart}>
            Добавить в корзину за {calculateTotal()} ₽
          </button>
        </div>
      </div>

      <div className="recommendations-section">
        <h2>Рекомендации</h2>
        <div className="recommendations-grid">
          {recommendations.map((rec) => {
           
            const cartItem = cartItems.find((item) => item.cartId === `home_${rec.id}`);
            const count = cartItem ? cartItem.count : 0;

            return (
              <div key={rec.id} className="rec-card">
                <div className="rec-image-box">
                  {isTrue(rec.canCustomise) && <span className="customise-badge">⚙️</span>}
                  <img
                    src={getImageUrl(rec.imageUrl)}
                    alt={rec.title}
                  />
                </div>
                <h4 className="rec-title">{rec.title}</h4>
                <p className="rec-desc">{rec.description}</p>

                <div className="rec-footer">
                  <span className="rec-price">от {rec.price} ₽</span>

                  {isTrue(rec.canCustomise) ? (
                    <button className="btn-customise">⚙️ Собрать</button>
                  ) : count > 0 ? (
                    <div className="counter-btn">
                      <button onClick={() => handleMinusRecFromCart(rec.id)}>−</button>
                      <span>{count}</span>
                      <button onClick={() => handleAddRecToCart(rec)}>+</button>
                    </div>
                  ) : (
                    <button className="btn-add" onClick={() => handleAddRecToCart(rec)}>
                      + Добавить
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default PizzaDetail;
