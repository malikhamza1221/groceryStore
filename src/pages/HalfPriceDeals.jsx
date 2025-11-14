import React from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Tag } from "lucide-react";

export default function HalfPriceDeals() {
  const { cart, addToCart } = useCart();
  const navigate = useNavigate();

  // 📦 Dummy half price products
  const products = [
    { id: 1, name: "Organic Milk", price: 1.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkLKYWOxZjXgQ0-xRP-vIYL4n-k1kjYMTCyw&s" },
    { id: 2, name: "Whole Grain Bread", price: 1.49, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpF-7r66xAsyMjgBEldkxgb4KBeOwUC9M1XA&s" },
    { id: 3, name: "Cheddar Cheese", price: 2.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2fcchHhlB4LLi2_fWle--iKcNg3I6bhgrLQ&s" },
    { id: 4, name: "Fresh Strawberries", price: 2.25, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBzVU22gKzURRQs2q1ssQ80WTqN3yrQYf0YQ&s" },
    { id: 5, name: "Orange Juice", price: 1.75, image: "https://images-prod.healthline.com/hlcmsresource/images/AN_images/orange-juice-1296x728-feature.jpg" },
    { id: 6, name: "Pasta", price: 1.50, image: "https://www.yummytummyaarthi.com/wp-content/uploads/2022/11/red-sauce-pasta-1.jpg" },
  ];

  // 💰 Total cart price
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white p-6">
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 bg-linear-to-r from-purple-100 to-pink-100 
                   text-purple-700 px-4 py-2 rounded-md border border-purple-200 
                   hover:from-purple-200 hover:to-pink-200 transition-all font-semibold shadow-sm mb-4"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      {/* 🏷️ Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-yellow-600 flex justify-center items-center gap-2">
          <Tag className="text-red-500 w-7 h-7" /> Half Price Deals
        </h1>
        <p className="text-gray-500">Grab these deals before they're gone!</p>
      </div>

      {/* Products Grid */}
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-32 object-cover rounded-md mb-3"
              />
              <h3 className="text-md font-semibold text-gray-800">{item.name}</h3>
              <p className="text-yellow-700 font-medium mb-2">£{item.price}</p>
              <button
                onClick={() => addToCart(item)}
                className="mt-auto bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold py-2 px-3 rounded-md transition"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="text-right mt-6">
          <p className="text-gray-700 font-semibold">
            Cart Total: <span className="text-yellow-600">£{total.toFixed(2)}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
