import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Drinks() {
  const { cart, addToCart, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  // 🧃 Drinks Product List
  const products = [
    { id: 1, name: "Coca-Cola (1.5L)", price: 2.49, category: "Soft Drinks", image: "https://images.unsplash.com/photo-1590080875835-f53eaf3a2c6b?auto=format&fit=crop&w=400&q=80" },
    { id: 2, name: "Pepsi (1.5L)", price: 2.29, category: "Soft Drinks", image: "https://images.unsplash.com/photo-1623068627930-0a89c02c5c60?auto=format&fit=crop&w=400&q=80" },
    { id: 3, name: "Sprite (1.5L)", price: 2.19, category: "Soft Drinks", image: "https://images.unsplash.com/photo-1613470207939-ec11e77e7d1a?auto=format&fit=crop&w=400&q=80" },
    { id: 4, name: "Fanta Orange (1.5L)", price: 2.39, category: "Soft Drinks", image: "https://images.unsplash.com/photo-1633375667016-2aee77d03f8c?auto=format&fit=crop&w=400&q=80" },
    { id: 5, name: "Red Bull Energy Drink (250ml)", price: 1.99, category: "Energy Drinks", image: "https://images.unsplash.com/photo-1613470459118-3e4d4d79f8f5?auto=format&fit=crop&w=400&q=80" },
    { id: 6, name: "Monster Energy (500ml)", price: 2.49, category: "Energy Drinks", image: "https://images.unsplash.com/photo-1613470459781-df8a6b9947b2?auto=format&fit=crop&w=400&q=80" },
    { id: 7, name: "Tropicana Orange Juice (1L)", price: 3.19, category: "Juices", image: "https://images.unsplash.com/photo-1600271886766-3a87c3d6f7a4?auto=format&fit=crop&w=400&q=80" },
    { id: 8, name: "Apple Juice (1L)", price: 2.99, category: "Juices", image: "https://images.unsplash.com/photo-1592928303071-83e16fc5a78a?auto=format&fit=crop&w=400&q=80" },
    { id: 9, name: "Mango Juice (1L)", price: 3.49, category: "Juices", image: "https://images.unsplash.com/photo-1600271886766-3a87c3d6f7a4?auto=format&fit=crop&w=400&q=80" },
    { id: 10, name: "Nestlé Pure Life (1.5L)", price: 1.29, category: "Water", image: "https://images.unsplash.com/photo-1623068627930-0a89c02c5c60?auto=format&fit=crop&w=400&q=80" },
    { id: 11, name: "Aquafina (1.5L)", price: 1.19, category: "Water", image: "https://images.unsplash.com/photo-1623068627930-0a89c02c5c60?auto=format&fit=crop&w=400&q=80" },
    { id: 12, name: "Lipton Iced Tea (500ml)", price: 2.39, category: "Iced Tea", image: "https://images.unsplash.com/photo-1613470207939-ec11e77e7d1a?auto=format&fit=crop&w=400&q=80" },
  ];

  // 🧭 Categories
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // 💰 Total
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col md:flex-row">
        {/* 🧃 Sidebar */}
        <aside className="md:w-1/4 w-full border-r border-gray-200 p-4 bg-[linear-gradient(to_bottom,#fafafa,#eeeeee)]">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Filter by Drink Type
          </h2>
          <ul className="space-y-2 mb-8">
            {categories.map((cat, i) => (
              <li key={i}>
                <button
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-md font-medium ${
                    selectedCategory === cat
                      ? "bg-purple-400 text-white"
                      : "hover:bg-purple-100 text-gray-700"
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>

          {/* 🛒 Cart Summary */}
          <div className="mt-8 border-t pt-4">
            <h3 className="text-gray-800 font-bold text-lg mb-2">
              Cart Summary
            </h3>
            <p className="text-gray-700">Items: {cart.length}</p>
            <p className="text-gray-700 font-semibold">
              Total: <span className="text-purple-600">£{total.toFixed(2)}</span>
            </p>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="mt-3 bg-red-500 hover:bg-red-600 text-white w-full py-2 rounded-md font-medium"
              >
                Clear Cart
              </button>
            )}
          </div>
        </aside>

        {/* 🍹 Product Section */}
        <main className="flex-1 p-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-linear-to-r from-purple-100 to-pink-100 text-purple-700 px-4 py-2 rounded-md 
                       border border-purple-200 hover:from-purple-200 hover:to-pink-200 transition-all font-semibold shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <h1 className="text-3xl font-extrabold text-purple-700 text-center mb-6">
            Refreshing Drinks Collection
          </h1>

          {/* Product Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((item) => (
              <div
                key={item.id}
                className="bg-[linear-gradient(to_bottom,#ffffff,#f5f5f5)] border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col justify-between"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-32 object-cover rounded-md mb-3"
                />
                <h3 className="text-md font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-purple-700 font-medium mb-2">
                  £{item.price}
                </p>
                <button
                  onClick={() => addToCart(item)}
                  className="mt-auto bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-3 rounded-md transition"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
