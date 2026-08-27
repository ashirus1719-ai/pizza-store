import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem, minusItem, removeItem } from "../redux/cartSlice";
import "../styles/CartSidebar.css";

import Korzina from "../assets/Korzina.png";

function CartSidebar({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const { items, totalPrice, totalCount } = useSelector((state) => state.cart);

  return (
    <>
      
      {isOpen && <div className="cart-overlay" onClick={onClose}></div>}

      <aside className={`cart-sidebar ${isOpen ? "open" : ""}`}>
        <div className="cart-sidebar-header">
          <h2>Корзина</h2>
          <button className="cart-close-btn" onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <img src={Korzina} alt="Пустая корзина" className="cart-empty-img" />
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {items.map((item) => (
                <div key={item.cartId} className="cart-item-mini">
                  <div className="cart-item-img-wrapper">
                    <img src={item.imageUrl} alt={item.title} />
                  </div>
                  <div className="cart-item-info">
                    <h4>{item.title}</h4>
                    <p>{item.type}, {item.size} см</p>
                  </div>
                  <div className="cart-item-controls">
                    <button onClick={() => dispatch(minusItem(item.cartId))}>−</button>
                    <span>{item.count}</span>
                    <button onClick={() => dispatch(addItem(item))}>+</button>
                  </div>
                  <div className="cart-item-price">{item.price * item.count} ₽</div>
                  <button className="cart-item-remove" onClick={() => dispatch(removeItem(item.cartId))}>✕</button>
                </div>
              ))}
            </div>

            <div className="cart-sidebar-footer">
              <div className="cart-total">
                <span>Итого:</span>
                <span className="cart-total-price">{totalPrice} ₽</span>
              </div>
              <button className="checkout-btn">Оформить заказ</button>
              <div className="cart-sidebar-disclaimer">
                <span>❗️</span> Бесплатная доставка от 1000 ₽
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

export default CartSidebar;
