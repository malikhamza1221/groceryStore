import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckSquare } from "lucide-react";

export default function ShoppingList() {
  const navigate = useNavigate();

  // 📦 Dummy shopping list items
  const [list, setList] = useState([
    { id: 1, name: "Bananas", quantity: 6, bought: false },
    { id: 2, name: "Milk", quantity: 2, bought: false },
    { id: 3, name: "Eggs", quantity: 12, bought: false },
    { id: 4, name: "Bread", quantity: 1, bought: false },
  ]);

  // ✅ Toggle bought status
  const toggleBought = (id) => {
    setList(
      list.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item
      )
    );
  };

  // ❌ Remove item
  const removeItem = (id) => {
    setList(list.filter((item) => item.id !== id));
  };

  // 🧹 Clear all
  const clearAll = () => {
    setList([]);
  };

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

      {/* 📝 Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-yellow-600 flex justify-center items-center gap-2">
          <CheckSquare className="text-green-500 w-7 h-7" /> Shopping List
        </h1>
        <p className="text-gray-500">Keep track of your planned purchases.</p>
      </div>

      {list.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">
          Your shopping list is empty 🛒
        </p>
      ) : (
        <div className="max-w-3xl mx-auto">
          <ul className="space-y-4">
            {list.map((item) => (
              <li
                key={item.id}
                className={`flex justify-between items-center bg-white border border-gray-200 rounded-md p-4 shadow-sm hover:shadow-md transition ${
                  item.bought ? "opacity-50 line-through" : ""
                }`}
              >
                <div>
                  <span className="font-medium text-gray-800">{item.name}</span>{" "}
                  <span className="text-gray-500">x{item.quantity}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleBought(item.id)}
                    className={`px-3 py-1 rounded-md font-medium transition ${
                      item.bought
                        ? "bg-yellow-400 text-gray-800 hover:bg-yellow-500"
                        : "bg-green-400 text-white hover:bg-green-500"
                    }`}
                  >
                    {item.bought ? "Undo" : "Bought"}
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition font-medium"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Clear All Button */}
          <div className="text-right mt-6">
            <button
              onClick={clearAll}
              className="bg-red-500 hover:bg-red-600 text-white py-2 px-5 rounded-md font-semibold transition"
            >
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
