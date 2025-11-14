import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Recipes() {
  const { cart, addToCart } = useCart();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");

  // 🍲 Dummy recipes list
  const recipes = [
    { id: 1, name: "Spaghetti Bolognese", category: "Pasta", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOW_rMHgSOi4IhmfR8AiWo2bwLV7WdK3uoUA&s" },
    { id: 2, name: "Chicken Curry", category: "Indian", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpY6Vjt8xmksn3J9yADjrkTQNnoSN41YBOQQ&s" },
    { id: 3, name: "Vegetable Stir Fry", category: "Asian", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRueFg0ek3-X08CZqq9NqmjRazYbgX38LvxlQ&s" },
    { id: 4, name: "Beef Tacos", category: "Mexican", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1nHG02s92DPIjxyRlhseB3Tg9Q7xSdBpyCQ&s" },
    { id: 5, name: "Pancakes", category: "Breakfast", image: "https://www.inspiredtaste.net/wp-content/uploads/2025/07/Pancake-Recipe-1.jpg" },
    { id: 6, name: "Caesar Salad", category: "Salads", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1yMsL3-aDiWbwhBk0ID96W0lhYDNB19Mk-g&s" },
    { id: 7, name: "Lasagna", category: "Pasta", image: "https://www.tasteofhome.com/wp-content/uploads/2025/07/Best-Lasagna_EXPS_ATBBZ25_36333_DR_07_01_2b.jpg" },
    { id: 8, name: "Butter Chicken", category: "Indian", image: "https://www.allrecipes.com/thmb/8L5gq8V7Kyl3qfoDe5vhCU_rvZI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-141169-Easy-Indian-Butter-Chicken-DDMFS-4x3-beauty-588ff54d1e0f4a0788906e851e27d540.jpg" },
    { id: 9, name: "Fried Rice", category: "Asian", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRywpuhBK9IiUv9q2QyvMc012IYN1dFtZCDEQ&s" },
    { id: 10, name: "Guacamole", category: "Mexican", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpHuADElFXidt48YEa-zWmgCzaiheRTv5HdQ&s" },
  ];

  // 🧭 Filter categories
  const categories = ["All", ...new Set(recipes.map((r) => r.category))];
  const filteredRecipes =
    selectedCategory === "All"
      ? recipes
      : recipes.filter((r) => r.category === selectedCategory);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col md:flex-row">
        {/* 🥘 Sidebar */}
        <aside className="md:w-1/4 w-full border-r border-gray-200 p-4 bg-[linear-gradient(to_bottom,#fafafa,#eeeeee)]">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Filter by Category</h2>
          <ul className="space-y-2 mb-8">
            {categories.map((cat, i) => (
              <li key={i}>
                <button
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-md font-medium ${
                    selectedCategory === cat
                      ? "bg-yellow-400 text-gray-800"
                      : "hover:bg-yellow-100 text-gray-700"
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>

          {/* 🛒 Cart Summary */}
          <div className="mt-8 border-t pt-4">
            <h3 className="text-gray-800 font-bold text-lg mb-2">Cart Summary</h3>
            <p className="text-gray-700">Items: {cart.length}</p>
            <p className="text-gray-700 font-semibold">
              Total: <span className="text-yellow-600">£{total.toFixed(2)}</span>
            </p>
          </div>
        </aside>

        {/* 🍴 Recipes Section */}
        <main className="flex-1 p-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-linear-to-r from-purple-100 to-pink-100 text-purple-700 px-4 py-2 rounded-md 
                       border border-purple-200 hover:from-purple-200 hover:to-pink-200 transition-all font-semibold shadow-sm mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <h1 className="text-3xl font-extrabold text-yellow-600 text-center mb-6">
            Delicious Recipes
          </h1>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredRecipes.map((item) => (
              <div
                key={item.id}
                className="bg-[linear-gradient(to_bottom,#ffffff,#f5f5f5)] border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col justify-between"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-32 object-cover rounded-md mb-3"
                />
                <h3 className="text-md font-semibold text-gray-800">{item.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{item.category}</p>
                <button
                  onClick={() => alert("Recipe Added to Favorites!")}
                  className="mt-auto bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold py-2 px-3 rounded-md transition"
                >
                  Add to Favorites
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
