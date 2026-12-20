import React, { useState } from "react";


function App() {

  const [quantity, setQuantity] = useState(1);

  const price = 124000;

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const totalPrice = quantity * price;

  return (
    <div>

      {/* Navbar */}

      <nav className="navbar">

        <h1>SAMSUNG</h1>

        <div className="nav-right">
          <h2>Home</h2>
          <h2>🛒 {quantity}</h2>
        </div>

      </nav>


      {/* Product Section */}

      <div className="container">

        {/* Product Card */}

        <div className="product-card">

          <img
  src="https://rukminim3.flixcart.com/image/480/640/xif0q/mobile/d/0/x/-resized-original-imahhyzrnhgzvdk4.jpeg?q=20"
  alt="Samsung Galaxy S25 Ultra"
/>

          <h2>Name: Samsung Galaxy S25 Ultra</h2>

          <h2>Price: ₹1,24,000</h2>

          {/* Quantity Buttons */}

          <div className="quantity">

            <button onClick={decrease}>-</button>

            <span>{quantity}</span>

            <button onClick={increase}>+</button>

          </div>

        </div>


        {/* Price Details */}

        <div className="details-card">

          <h3>Name: Samsung Galaxy S25 Ultra</h3>

          <h3>Price: ₹1,24,000</h3>

          <h3>Specifications:</h3>

          <ul>
            <li>12GB RAM | 512 GB ROM</li>
            <li>17.53 cm (6.9 inch) Quad HD+ Display</li>
            <li>5000 mAh Battery</li>
            <li>8 Elite Snapdragon</li>
          </ul>

          <div className="total">

            <h3>
              Quantity: {quantity} × ₹{price.toLocaleString("en-IN")}
            </h3>

            <h3>
              Total Price: ₹{totalPrice.toLocaleString("en-IN")}
            </h3>

            <button
              className="buy-btn"
              onClick={() => alert("Thank you for your purchase!")}
            >
              Buy
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;