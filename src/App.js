import React, { useState } from "react";
import "./index.css";

function App() {
  const foodItems = [
    { id: 1, name: "Pizza", price: 199 },
    { id: 2, name: "Burger", price: 99 },
    { id: 3, name: "Pasta", price: 149 },
    { id: 4, name: "Sandwich", price: 79 }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container">
      <h1>Food Ordering App</h1>

      <div className="main-content">
        
        <div className="menu-section">
          <h2>Menu</h2>

          {foodItems.map((item) => (
            <div className="food-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <button onClick={() => addToCart(item)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        <div className="cart-section">
          <h2>Cart</h2>

          {cart.length === 0 ? (
            <p>Cart is Empty</p>
          ) : (
            cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <p>
                  {item.name} - ₹{item.price}
                </p>

                <button onClick={() => removeFromCart(index)}>
                  Remove
                </button>
              </div>
            ))
          )}

          <h3>Total: ₹{total}</h3>
        </div>

      </div>
    </div>
  );
}

export default App;