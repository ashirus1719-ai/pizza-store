import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { navigate } from "../router";
import "../styles/Header.css";
import phon from "../assets/phone.png";

const API_BASE_URL = "https://pizza-api-pj4j.onrender.com";

function Header({
  user = null,
  onCart,
  onLogin,
  onLogout,
}) {
  const { totalCount, totalPrice } = useSelector((state) => state.cart);

  const [profileOpen, setProfileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isFocused, setIsFocused] = useState(false);
  const [loading, setLoading] = useState(false);

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [phoneInput, setPhoneInput] = useState("");

  const searchRef = useRef(null);

  const formatPrice = (price) => `${price?.toLocaleString("ru-RU") || 0} ₽`;

  const getImageUrl = (url) => {
    if (!url) return "";
    return url.startsWith("http") ? url : `${API_BASE_URL}${url}`;
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!searchValue.trim()) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await axios.get(`${API_BASE_URL}/api/v1/pizzas`);
        const query = searchValue.toLowerCase();
        const filtered = response.data.filter((pizza) =>
          pizza.title.toLowerCase().includes(query)
        );
        setSearchResults(filtered);
      } catch (err) {
        console.error("Ошибка при поиске:", err);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchValue]);

  const renderHighlightedTitle = (title, query) => {
    if (!query) return title;
    const index = title.toLowerCase().indexOf(query.toLowerCase());
    if (index === -1) return title;

    const before = title.substring(0, index);
    const match = title.substring(index, index + query.length);
    const after = title.substring(index + query.length);

    return (
      <>
        {before}
        <strong className="search-highlight">{match}</strong>
        {after}
      </>
    );
  };

  const handleSelectPizza = (id) => {
    navigate(`/pizza/${id}`);
    setSearchValue("");
    setSearchResults([]);
    setIsFocused(false);
  };

  const handleLoginSubmit = () => {
    if (phoneInput.trim()) {
      onLogin?.(phoneInput);
      setIsLoginOpen(false);
      setPhoneInput("");
    }
  };

  return (
    <header className="header">
      
      <div className="header-logo" onClick={() => navigate("/")}>
        <div className="logo-icon">◢</div>
        <div className="logo-text">
          <div className="logo-title">NEXT PIZZA</div>
          <div className="logo-subtitle">вкусно — и не только</div>
        </div>
      </div>

      
      <div className="header-search-wrapper" ref={searchRef}>
        <div className={`header-search ${isFocused ? "focused" : ""}`}>
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Поиск пиццы..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
          />

          {searchValue && (
            <button
              className="clear-icon"
              onClick={() => {
                setSearchValue("");
                setSearchResults([]);
              }}
            >
              ✕
            </button>
          )}
        </div>

        {isFocused && searchValue.trim() !== "" && (
          <div className="search-popup">
            {loading ? (
              <div className="search-popup-message">Загрузка...</div>
            ) : searchResults.length > 0 ? (
              searchResults.map((pizza) => (
                <div
                  key={pizza.id}
                  className="search-item"
                  onClick={() => handleSelectPizza(pizza.id)}
                >
                  <img
                    src={getImageUrl(pizza.imageUrl)}
                    alt={pizza.title}
                    className="search-item-image"
                  />
                  <span className="search-item-title">
                    {renderHighlightedTitle(pizza.title, searchValue)}
                  </span>
                  <span className="search-item-price">{pizza.price} ₽</span>
                </div>
              ))
            ) : (
              <div className="search-popup-message">Ничего не найдено 🍕</div>
            )}
          </div>
        )}
      </div>

      
      <div className="header-right">
        
        <div className="profile-container">
          <button
            className="profile-button"
            onClick={() => user ? setProfileOpen(!profileOpen) : setIsLoginOpen(true)}
          >
            <span className="profile-icon">♙</span>
            <span>{user ? "Профиль" : "Войти"}</span>
          </button>

          {profileOpen && user && (
            <div className="profile-dropdown">
              <div className="profile-user">{user}</div>
              <button
                className="dropdown-item"
                onClick={() => {
                  onLogout?.();
                  setProfileOpen(false);
                }}
              >
                Выйти
              </button>
            </div>
          )}
        </div>

        
        <button className="header-cart" onClick={onCart}>
          
          <span className="cart-price">{formatPrice(totalPrice)}</span>
          <span className="cart-divider"></span>
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{totalCount}</span>
        </button>
      </div>

      
      {isLoginOpen && (
        <div className="login-modal-overlay" onClick={() => setIsLoginOpen(false)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <button className="login-close-btn" onClick={() => setIsLoginOpen(false)}>
              ✕
            </button>
            
            
            <div className="login-modal-illustration">
              <img src={phon} alt="Phone" />
            </div>

            
            <div className="login-modal-content">
              <h2 className="login-modal-title">Вход в аккаунт</h2>
              <p className="login-modal-subtitle">
                Введите номер телефона, чтобы войти или зарегистрироваться
              </p>
              
              <input
                type="tel"
                className="login-modal-input"
                placeholder="+7 (___) ___-__-__"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
              />
              
              <button className="login-modal-submit" onClick={handleLoginSubmit}>
                Получить код по SMS
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
