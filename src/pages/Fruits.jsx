import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


export default function Fruits() {
  const { cart, addToCart, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");

  // 🍎 Fruits Products List
  const products = [
    { id: 1, name: "Fresh Apples", price: 3.99, category: "Apple", image: "https://media.istockphoto.com/id/187420397/photo/red-apples.jpg?s=612x612&w=0&k=20&c=2gP5VblBy8wBB1aMuB9godHm_QYuKOdvb1U_f9h4Kjk=" },
    { id: 2, name: "Bananas", price: 2.49, category: "Banana", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Bananas.jpg/1200px-Bananas.jpg" },
    { id: 3, name: "Oranges", price: 4.25, category: "Orange", image: "https://www.allrecipes.com/thmb/y_uvjwXWAuD6T0RxaS19jFvZyFU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1205638014-2000-d0fbf9170f2d43eeb046f56eec65319c.jpg" },
    { id: 4, name: "Grapes", price: 5.75, category: "Grapes", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCaSUv7rhNDxj6yq2R3a4kes3rLpSeRsQu8Q&s" },
    { id: 5, name: "Mangoes", price: 6.49, category: "Mango", image: "https://i0.wp.com/post.medicalnewstoday.com/wp-content/uploads/sites/3/2022/01/mangoes_what_to_know_1296x728_header-1024x575.jpg?w=1155&h=1528" },
    { id: 6, name: "Pineapples", price: 3.75, category: "Tropical", image: "https://media.self.com/photos/5b4371cc4d0c3c282a8878d3/4:3/w_2560%2Cc_limit/pineapple.jpg" },
    { id: 7, name: "Kiwis", price: 4.99, category: "Tropical", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSUP9_qmkoFntGDUwoLZ-G_PBruk9wIiIZbA&s" },
    { id: 8, name: "Strawberries", price: 5.25, category: "Berries", image: "https://cdn.mos.cms.futurecdn.net/r5ibnDz656ibgejAdjWHaj.jpg" },
    { id: 9, name: "Blueberries", price: 6.75, category: "Berries", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzcqFYpPkkoW07OIbAU-Z4rdZkZkZL0gbGUQ&s" },
    { id: 10, name: "Watermelon", price: 7.99, category: "Melon", image: "https://greenharvest.com.au/cdn/shop/files/Watermelon_All_Sweet.jpg?v=1739766671&width=1214" },
    { id: 11, name: "Papaya", price: 4.49, category: "Tropical", image: "https://healthwire.pk/wp-content/uploads/2022/03/Papaya-benefits-840x480.jpg" },
    { id: 12, name: "Peach", price: 3.5, category: "Stone Fruits", image: "https://healthwire.pk/wp-content/uploads/2022/04/peach-benefits-840x480.jpg" },
    { id: 13, name: "Plum", price: 3.25, category: "Stone Fruits", image: "https://healthyfamilyproject.com/wp-content/uploads/2020/05/Plums-background.jpg" },
    { id: 14, name: "Avocado", price: 5.25, category: "Tropical", image: "https://www.tayyib.pk/cdn/shop/products/kenyan-avocado-949780.jpg?v=1704437783" },
    { id: 15, name: "Lemon", price: 2.75, category: "Citrus", image: "https://foodprint.org/wp-content/uploads/2018/10/AdobeStock_222132175.jpeg" },
    { id: 16, name: "Cherry", price: 7.5, category: "Berries", image: "https://www.simplyrecipes.com/thmb/qM4OHyTEdSjpHbfhIJAk-fCWK6k=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Simply-Recipes-How-Store-Recipes-LEAD-OPTION-04-0bf195d4fee44090a3b4b89b6cfbf3e0.jpg" },
    { id: 17, name: "Guava", price: 4.75, category: "Tropical", image: "https://cdn.britannica.com/59/139059-050-30794D53/Guava-fruit.jpg" },
    { id: 18, name: "Pomegranate", price: 5.99, category: "Tropical", image: "https://healthyfamilyproject.com/wp-content/uploads/2020/05/Pomegranate-background.jpg" },
    { id: 19, name: "Coconut", price: 3.25, category: "Tropical", image: "https://img.lb.wbmdstatic.com/vim/live/webmd/consumer_assets/site_images/article_thumbnails/BigBead/coconut_bigbead/1800x1200_getty_rf_coconut_bigbead.jpg" },
    { id: 20, name: "Dragon Fruit", price: 6.75, category: "Exotic", image: "https://aapkafarm.pk/cdn/shop/files/2_ff2ba3b9-caaf-45bd-91ec-4ccbd7d58be2.png?v=1711737450" },
  ];

  // 🧭 Filter Categories
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // 💰 Total
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col md:flex-row">
        {/* 🍋 Sidebar */}
        <aside className="md:w-1/4 w-full border-r border-gray-200 p-4 bg-[linear-gradient(to_bottom,#fafafa,#eeeeee)]">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Filter by Fruit Type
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

        {/* 🍎 Product Section */}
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
            Fresh Fruits Collection
          </h1>

          {/* Products Grid */}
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
