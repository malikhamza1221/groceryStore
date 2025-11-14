import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Baby() {
  const { cart, addToCart, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
const navigate = useNavigate();

  // 👶 Baby Products List
  const products = [
    { id: 1, name: "Baby Diapers - Pack of 40", price: 9.99, category: "Diapers", image: "https://bubbiesdiapers.com/cdn/shop/files/SmallEconomyBubbiesPackof2.jpg?v=1753437060" },
    { id: 2, name: "Baby Lotion", price: 4.49, category: "Skincare", image: "https://pk.herbion.com/cdn/shop/files/baby-loction-3.jpg?v=1696936238" },
    { id: 3, name: "Baby Powder", price: 3.99, category: "Skincare", image: "https://themothercare.pk/cdn/shop/files/Baby_Powder_Natural_Large_385gm.jpg?v=1748253711" },
    { id: 4, name: "Baby Shampoo", price: 5.25, category: "Bath", image: "https://springs.com.pk/cdn/shop/files/8851123342636.jpg?v=1747849643" },
    { id: 5, name: "Baby Soap", price: 2.99, category: "Bath", image: "https://nexton.com.pk/cdn/shop/files/IMG-20230619-WA0004_dc979585-04f5-499e-9e20-400f1326fd71.jpg?v=1694762197&width=2048" },
    { id: 6, name: "Baby Wipes - 100 Sheets", price: 3.75, category: "Wipes", image: "https://babycloset.pk/cdn/shop/products/P78101_800x.png?v=1664194078" },
    { id: 7, name: "Baby Feeding Bottle", price: 6.5, category: "Feeding", image: "https://cdn-ileemcp.nitrocdn.com/siHZfTcfiMUerWWlUtKmnAjQeXYrJoXB/assets/images/optimized/rev-150749d/www.purejoy.pk/wp-content/uploads/2022/07/Farlin-Mom-Fit-Standard-Neck-PP-Bottle-140ml-Blue-AB-41011-B.webp" },
    { id: 8, name: "Baby Formula Milk", price: 12.99, category: "Feeding", image: "https://cdn.shopify.com/s/files/1/0839/1226/1948/articles/Formula-milk.png?v=1709121408" },
    { id: 9, name: "Baby Blanket", price: 8.25, category: "Clothing", image: "https://mahee.pk/cdn/shop/products/Untitled-r.jpg?v=1677843010" },
    { id: 10, name: "Baby Bodysuit", price: 6.99, category: "Clothing", image: "https://infantino.pk/cdn/shop/collections/body_suit_10_ii_1200x1200.jpg?v=1719236784" },
    { id: 11, name: "Baby Mittens", price: 2.25, category: "Clothing", image: "https://www.raphandremy.com/cdn/shop/products/RAPH_REMY_Premium_Bamboo_Baby_Mittens_5.jpg?v=1709710292&width=800" },
    { id: 12, name: "Baby Hat", price: 3.25, category: "Clothing", image: "https://www.melondipity.com/cdn/shop/products/Brown_Bunny_cropped_grande.jpg?v=1571438502" },
    { id: 13, name: "Baby Toothbrush", price: 2.49, category: "Care", image: "https://hips.hearstapps.com/hmg-prod/images/gh-081622-baby-toothbrushes-1660760687.png?crop=0.532xw:0.818xh;0.231xw,0.0640xh&resize=1200:*" },
    { id: 14, name: "Baby Hair Brush", price: 3.15, category: "Care", image: "https://img.drz.lazcdn.com/g/kf/Sbb0e21a4cb80430db4e7ffe9b3c15964t.jpg_960x960q80.jpg_.webp" },
    { id: 15, name: "Baby Rattle Toy", price: 4.99, category: "Toys", image: "https://img.drz.lazcdn.com/static/pk/p/0ecd736c16f0f1327e87371d5d0b1b45.jpg_720x720q80.jpg" },
    { id: 16, name: "Soft Plush Toy", price: 7.5, category: "Toys", image: "https://eveen.pk/cdn/shop/files/24370474-E868-4579-9C65-72A3BE1B1EA7.jpg?v=1734537948" },
    { id: 17, name: "Baby Bibs - Set of 3", price: 3.75, category: "Accessories", image: "https://zubaidas.com/cdn/shop/files/BP41514.jpg?v=1747900000&width=1080" },
    { id: 18, name: "Baby Pacifier", price: 2.99, category: "Accessories", image: "https://cuddles.pk/cdn/shop/files/BLUE_634b25dd-475f-4a8d-8c30-951b90b4e659_large.png?v=1708074299" },
    { id: 19, name: "Baby Stroller", price: 49.99, category: "Travel", image: "https://i5.walmartimages.com/seo/Costway-Foldable-Baby-Stroller-2-in-1-Newborn-Infant-Travel-Buggy-Pushchair-22-lbs-Gray_d5d0e7ba-e1df-4ee5-bd37-6c4a934cf317.38a838b43c51749c9fe66efca6bb9f8a.jpeg" },
    { id: 20, name: "Baby Car Seat", price: 79.99, category: "Travel", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTbmy2WwgXoFN-FrS71JWn7uk9b684nnKuaw&s" },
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
        {/* 👶 Sidebar */}
        <aside className="md:w-1/4 w-full border-r border-gray-200 p-4 bg-[linear-gradient(to_bottom,#fafafa,#eeeeee)]">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Filter by Category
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
              Total: <span className="text-yellow-600">£{total.toFixed(2)}</span>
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

        {/* 👕 Product Section */}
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
            Baby Care & Essentials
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
        </main>
      </div>
    </div>
  );
}
