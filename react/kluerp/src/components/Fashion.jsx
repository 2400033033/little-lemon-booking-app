import React from 'react'
import './Fashion.css'

const Fashion = () => {
  const products = [
    { img: "/Screenshot 2025-10-07 210725.png", price: "200$" },
    { img: "/Screenshot 2025-10-07 210741.png", price: "200$" },
    { img: "/Screenshot 2025-10-07 210755.png", price: "200$" },
    { img: "/Screenshot 2025-10-07 210807.png", price: "200$" },
    { img: "/Screenshot 2025-10-07 210825.png", price: "200$" },
    { img: "/Screenshot 2025-10-07 210838.png", price: "200$" },
    { img: "/Screenshot 2025-10-07 210901.png", price: "200$" }
  ]

  return (
    <div className="fashion-container">
      <h1>Fashion Page</h1>

      <div className="fashion-grid">
        {products.map((item, index) => (
          <div key={index} className="fashion-card">
            <img src={item.img} alt="fashion product" />
            <div className="fashion-buttons">
              <button>{item.price}</button>
              <button>add to cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Fashion