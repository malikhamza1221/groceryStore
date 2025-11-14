import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Eye } from "lucide-react";

export default function RecentlyViewed() {
  const navigate = useNavigate();

  // 📦 Dummy recently viewed items (replace with real data later)
  const [recent, setRecent] = React.useState([
    {
      id: 1,
      name: "Orange Juice",
      price: 3.49,
      image: "https://placehold.co/150",
    },
    {
      id: 2,
      name: "Whole Wheat Bread",
      price: 2.99,
      image: "https://placehold.co/150",
    },
    {
      id: 3,
      name: "Almond Milk",
      price: 4.25,
      image: "https://placehold.co/150",
    },
  ]);

  // ❌ Remove single item
  const removeItem = (id) => {
    setRecent(recent.filter((item) => item.id !== id));
  };

  // 🧹 Clear all
  const clearAll = () => {
    setRecent([]);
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

      {/* 👁️ Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-yellow-600 flex justify-center items-center gap-2">
          <Eye className="text-blue-500 w-7 h-7" /> Recently Viewed
        </h1>
        <p className="text-gray-500">Products you’ve looked at recently.</p>
      </div>

      {recent.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">
          You haven’t viewed any products yet 😔
        </p>
      ) : (
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {recent.map((item) => (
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
                  onClick={() => removeItem(item.id)}
                  className="mt-auto text-red-500 hover:underline font-medium"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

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
