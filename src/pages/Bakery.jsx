import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


export default function Bakery() {
  const { cart, addToCart, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
const navigate = useNavigate();

  const products = [
    { id: 1, name: "Croissant", price: 2.5, category: "Pastries", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiDtkdyRh2yjlRKvzCN-zboBk2zQt-AqGKzg&s" },
    { id: 2, name: "Chocolate Cake", price: 5.99, category: "Cakes", image: "https://butternutbakeryblog.com/wp-content/uploads/2023/04/chocolate-cake.jpg" },
    { id: 3, name: "Garlic Bread", price: 3.25, category: "Bread", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm_5JXN_-zz5UwhDqdid-3PObF6v9pwemG5g&s" },
    { id: 4, name: "Blueberry Muffin", price: 2.75, category: "Muffins", image: "https://www.allrecipes.com/thmb/8Qng6KhaZ5n6SZbRPoF4QTGaTI8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-6865-To-Die-For-Blueberry-Muffins-ddmfs-4x3-78c12ec9b46e4225aed6317f592b1bf2.jpg" },
    { id: 5, name: "Donut", price: 1.99, category: "Pastries", image: "https://nayabazar.pk/images/products/kis2FgoGyiDvRLb.jpeg" },
    { id: 6, name: "Banana Bread", price: 4.5, category: "Bread", image: "https://www.allrecipes.com/thmb/fAkQn-FhjF89oTJ5JXpgwvwNf34=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20144-banana-banana-bread-VAT-009-4x3-B-78f1cfc64bfa451e8a0fead814719b9f.jpg" },
    { id: 7, name: "Cinnamon Roll", price: 3.75, category: "Pastries", image: "https://www.abakingjourney.com/wp-content/uploads/2022/11/Coffee-Cinnamon-Rolls-Feature1.jpg" },
    { id: 8, name: "Brownie", price: 2.99, category: "Cakes", image: "https://icecreambakery.in/wp-content/uploads/2024/12/Brownie-Recipe-with-Cocoa-Powder.jpg" },
    { id: 9, name: "Cheese Danish", price: 3.5, category: "Pastries", image: "https://www.stetted.com/wp-content/uploads/2021/12/Starbucks-Cheese-Danish-Photo.jpg" },
    { id: 10, name: "Vanilla Cupcake", price: 2.25, category: "Cakes", image: "https://www.allrecipes.com/thmb/i9KCEbxUGQ1Sa4F7Gts7SGBOpoM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/157877-vanilla-cupcakes-ddmfs-4X3-0397-59653731be1d4769969698e427d7f5bc.jpg" },
    { id: 11, name: "Bagel", price: 1.75, category: "Bread", image: "https://www.layersofhappiness.com/wp-content/uploads/2023/07/Everything-Bagel-Breakfast-Sandwich-6-700x1050.jpg" },
    { id: 12, name: "Strawberry Tart", price: 4.25, category: "Pastries", image: "https://www.yourhomebasedmom.com/wp-content/uploads/2020/06/strawberry-tart-14-1.jpg" },
    { id: 13, name: "Lemon Cake Slice", price: 3.99, category: "Cakes", image: "https://www.marthastewart.com/thmb/nYvFvXswk_Dz2mnCd6I5IpMgoXU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/632498-lemon-cake-hero-01-16x9-9192573f316d4d3b8b7f08fc9cc71dde.jpg" },
    { id: 14, name: "Baguette", price: 2.5, category: "Bread", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Baguettes%2C_Paris%2C_France_-_panoramio.jpg/1200px-Baguettes%2C_Paris%2C_France_-_panoramio.jpg" },
    { id: 15, name: "Apple Pie", price: 4.99, category: "Pies", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXICXbc7DNxZz6mDoVMAcgHdH8nuPiK1FWxg&s" },
    { id: 16, name: "Chocolate Eclair", price: 3.75, category: "Pastries", image: "https://www.recipetineats.com/tachyon/2022/11/Eclairs_0a.jpg" },
    { id: 17, name: "Cupcake Box (6pc)", price: 8.5, category: "Cakes", image: "https://homebakersmart.co.in/cdn/shop/products/NWRV_GJyQCxjY6C58jS.jpg?v=1689416118" },
    { id: 18, name: "Puff Pastry", price: 3.15, category: "Pastries", image: "https://kitchen335co.com/wp-content/uploads/2020/02/Chocolate-Puff-Pastry-Rolls-BLOG-3-of-6.jpg" },
    { id: 19, name: "Whole Wheat Bread", price: 3.0, category: "Bread", image: "https://sallysbakingaddiction.com/wp-content/uploads/2024/01/whole-wheat-sandwich-bread-2.jpg" },
    { id: 20, name: "Mini Cheesecake", price: 5.25, category: "Cakes", image: "https://www.savingdessert.com/wp-content/uploads/2023/08/Mini-Cheesecake-Recipe-10.jpg" },
  ];

  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col md:flex-row">
        {/* 🧭 Sidebar */}
        <aside className="md:w-1/4 w-full border-r border-gray-200 p-4 bg-[linear-gradient(to_bottom,#fafafa,#eeeeee)]">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Filter by Bakery Type
          </h2>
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
            <h3 className="text-gray-800 font-bold text-lg mb-2">
              Cart Summary
            </h3>
            <p className="text-gray-700">Items: {cart.length}</p>
            <p className="text-gray-700 font-semibold">
              Total:{" "}
              <span className="text-yellow-600">£{total.toFixed(2)}</span>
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

        {/* 🥐 Bakery Items */}
        <main className="flex-1 p-6">
          <button
  onClick={() => navigate(-1)}
  className="flex items-center gap-2 bg-linear-to-r from-purple-100 to-pink-100 text-purple-700 px-4 py-2 rounded-md 
             border border-purple-200 hover:from-purple-200 hover:to-pink-200 transition-all font-semibold shadow-sm"
>
  <ArrowLeft className="w-5 h-5" />
  Back
</button>

          <h1 className="text-3xl font-extrabold text-yellow-600 text-center mb-6">
            Fresh Bakery Delights
          </h1>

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
                <p className="text-yellow-700 font-medium mb-2">
                  £{item.price}
                </p>
                <button
                  onClick={() => addToCart(item)}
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
