import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem, minusItem, removeItem } from "../redux/cartSlice";
import { navigate } from "../router";
import "../styles/Checkout.css";

function Checkout() {
  const dispatch = useDispatch();
  const { items, totalPrice, totalCount } = useSelector((state) => state.cart);

  const deliveryPrice = totalPrice >= 2000 ? 0 : 150;
  const grandTotal = totalPrice + deliveryPrice;

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <h2>Корзина пуста 🍕</h2>
          <p>Добавьте пиццы, чтобы оформить заказ.</p>
          <button className="btn-go-home" onClick={() => navigate("/")}>
            Вернуться на главную
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1 className="checkout-title">Оформление заказа</h1>
        
        <div className="checkout-layout">
          
          <div className="checkout-main">
            
            
            <div className="checkout-section">
              <h2 className="section-title">1. Корзина</h2>
              <div className="checkout-cart-items">
                {items.map((item) => (
                  <div key={item.cartId} className="checkout-cart-item">
                    <div className="checkout-item-img">
                      <img src={item.imageUrl} alt={item.title} />
                    </div>
                    <div className="checkout-item-info">
                      <h3>{item.title}</h3>
                      <p>{item.type}, {item.size} см</p>
                    </div>
                    <div className="checkout-item-controls">
                      <button onClick={() => dispatch(minusItem(item.cartId))}>−</button>
                      <span>{item.count}</span>
                      <button onClick={() => dispatch(addItem(item))}>+</button>
                    </div>
                    <div className="checkout-item-price">{item.price * item.count} ₽</div>
                    <button 
                      className="checkout-item-remove" 
                      onClick={() => dispatch(removeItem(item.cartId))}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            
            <div className="checkout-section">
              <h2 className="section-title">2. Персональная информация</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Имя *</label>
                  <input type="text" placeholder="Введите ваше имя" />
                </div>
                <div className="form-group">
                  <label>Фамилия *</label>
                  <input type="text" placeholder="Введите вашу фамилию" />
                </div>
                <div className="form-group">
                  <label>Электронная почта</label>
                  <input type="email" placeholder="example@mail.com" />
                </div>
                <div className="form-group">
                  <label>Телефон *</label>
                  <input type="tel" placeholder="+7 (___) ___-__-__" />
                </div>
              </div>
            </div>

            
            <div className="checkout-section">
              <h2 className="section-title">3. Адрес доставки</h2>
              <div className="form-grid">
                <div className="form-group full-width">
                  <label>Адрес доставки *</label>
                  <input type="text" placeholder="Улица, дом" />
                </div>
                <div className="form-group">
                  <label>Квартира</label>
                  <input type="text" placeholder="Номер квартиры" />
                </div>
                <div className="form-group">
                  <label>Подъезд</label>
                  <input type="text" placeholder="Номер подъезда" />
                </div>
                <div className="form-group">
                  <label>Этаж</label>
                  <input type="text" placeholder="Этаж" />
                </div>
                <div className="form-group full-width">
                  <label>Комментарий к заказу</label>
                  <textarea placeholder="Например: Позвонить за 10 минут до прибытия" rows="3"></textarea>
                </div>
              </div>
            </div>

          </div>

          
          <aside className="checkout-sidebar">
            <h3 className="sidebar-title">Ваш заказ</h3>
            
            <div className="summary-row">
              <span>Товары ({totalCount} шт)</span>
              <span>{totalPrice} ₽</span>
            </div>
            <div className="summary-row">
              <span>Стоимость доставки</span>
              <span>{deliveryPrice === 0 ? "Бесплатно" : `${deliveryPrice} ₽`}</span>
            </div>
            
            <div className="summary-disclaimer">
              ❗️ Бесплатная доставка от 2000 ₽
            </div>

            <div className="summary-total">
              <span>Итого</span>
              <span className="total-price">{grandTotal} ₽</span>
            </div>

            <button className="btn-pay" onClick={() => alert("Заказ оформлен (демо)!")}>
              Перейти к оплате
            </button>
            
            <button className="btn-back" onClick={() => navigate("/")}>
              ← Вернуться в меню
            </button>
          </aside>

        </div>
      </div>
    </div>
  );
}

export default Checkout;
