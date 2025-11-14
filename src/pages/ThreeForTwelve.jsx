import React from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Tag } from "lucide-react";

export default function ThreeForTwelve() {
  const { cart, addToCart } = useCart();
  const navigate = useNavigate();

  // 📦 3 for £12 Products (dummy data)
  const products = [
    { id: 1, name: "Chocolate Bar", price: 4.50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyNWx6_lqXeZxcaorNTnND54mw1YMyZoAppQ&s" },
    { id: 2, name: "Bag of Crisps", price: 4.00, image: "https://files.ekmcdn.com/334e65/images/walkers-ready-salted-crisps-grab-bag-45g-1973-p.png" },
    { id: 3, name: "Soft Drink", price: 3.50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtuyDIbdsfh-sKMDvYtYFZnNc35-woxf2O-Q&s" },
    { id: 4, name: "Fruit Snack Pack", price: 4.25, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSitoiI5WfQhX0YC49tz9tokyqF4jl7yzHxYQ&s" },
    { id: 5, name: "Cookie Pack", price: 3.75, image: "https://images.deliveryhero.io/image/darkstores/nv-global-catalog/pk/9a2bd7d9-a077-4489-ab7c-66b46b3f9065.jpg?height=480" },
    { id: 6, name: "Energy Drink", price: 4.00, image: "https://img.drz.lazcdn.com/g/kf/S2d1cb161d8fa45d3be3485ea9ac4da88r.jpg_720x720q80.jpg" },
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
          <Tag className="text-red-500 w-7 h-7" /> Any 3 for £12
        </h1>
        <p className="text-gray-500">Pick any 3 items and get them for just £12!</p>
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
