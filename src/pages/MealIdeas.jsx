import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function MealIdeas() {
  const { cart, addToCart } = useCart();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");

  // 🍽️ Dummy meal ideas
  const meals = [
    { id: 1, name: "Vegan Buddha Bowl", category: "Vegan", price: 7.99, image: "https://placehold.co/150" },
    { id: 2, name: "Chicken Stir Fry", category: "Non-Veg", price: 8.99, image: "https://placehold.co/150" },
    { id: 3, name: "Quinoa Salad", category: "Vegan", price: 6.75, image: "https://placehold.co/150" },
    { id: 4, name: "Grilled Salmon", category: "Non-Veg", price: 12.5, image: "https://placehold.co/150" },
    { id: 5, name: "Pasta Primavera", category: "Vegetarian", price: 9.25, image: "https://placehold.co/150" },
    { id: 6, name: "Veggie Wrap", category: "Vegetarian", price: 6.5, image: "https://placehold.co/150" },
    { id: 7, name: "Breakfast Smoothie", category: "Beverages", price: 4.5, image: "https://placehold.co/150" },
    { id: 8, name: "Protein Pancakes", category: "Beverages", price: 5.75, image: "https://placehold.co/150" },
  ];

  // 🧭 Filter categories
  const categories = ["All", ...new Set(meals.map((meal) => meal.category))];
  const filteredMeals =
    selectedCategory === "All"
      ? meals
      : meals.filter((meal) => meal.category === selectedCategory);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col md:flex-row">
        {/* 🥗 Sidebar */}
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

        {/* 🍴 Meal Ideas Section */}
        <main className="flex-1 p-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-linear-to-r from-purple-100 to-pink-100 text-purple-700 px-4 py-2 rounded-md 
                       border border-purple-200 hover:from-purple-200 hover:to-pink-200 transition-all font-semibold shadow-sm mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <h1 className="text-3xl font-extrabold text-yellow-600 text-center mb-6 flex justify-center items-center gap-2">
            <BookOpen className="text-purple-500 w-7 h-7" /> Meal Ideas
          </h1>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredMeals.map((meal) => (
              <div
                key={meal.id}
                className="bg-[linear-gradient(to_bottom,#ffffff,#f5f5f5)] border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col justify-between"
              >
                <img
                  src={meal.image}
                  alt={meal.name}
                  className="w-full h-32 object-cover rounded-md mb-3"
                />
                <h3 className="text-md font-semibold text-gray-800">{meal.name}</h3>
                <p className="text-yellow-700 font-medium mb-2">£{meal.price}</p>
                <button
                  onClick={() => addToCart(meal)}
                  className="mt-auto bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold py-2 px-3 rounded-md transition"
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
