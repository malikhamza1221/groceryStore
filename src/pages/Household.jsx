import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


export default function Household() {
  const { cart, addToCart, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
const navigate = useNavigate();

  // 🧹 Household Products List
  const products = [
    { id: 1, name: "Laundry Detergent", price: 5.99, category: "Cleaning", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Laundry_detergents.jpg/330px-Laundry_detergents.jpg" },
    { id: 2, name: "Dish Soap", price: 2.49, category: "Cleaning", image: "https://res.cloudinary.com/hksqkdlah/image/upload/c_fill,dpr_2.0,f_auto,fl_lossy.progressive.strip_profile,g_faces:auto,h_240,q_auto:low,w_400/v1/ATK%20Reviews/2025/Dish%20Soap/SPS_DishSoap-Hero-9" },
    { id: 3, name: "Glass Cleaner", price: 3.75, category: "Cleaning", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2o9wVkJxi8fStEByCSdZiFCmytocYBXY08A&s" },
    { id: 4, name: "Floor Cleaner", price: 4.99, category: "Cleaning", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8ycnJTW-icrjnCDYzSOB4ZzoPPoeU5Ow98w&s" },
    { id: 5, name: "Toilet Cleaner", price: 3.25, category: "Cleaning", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTod_lYFK94N2Awr5ltHtEYuz-dzdwQPmWsIw&s" },
    { id: 6, name: "Garbage Bags", price: 2.99, category: "Essentials", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnskTs9helOImd7cZGmM-Bo5DaAu_VDfZXzA&s" },
    { id: 7, name: "Paper Towels", price: 3.75, category: "Essentials", image: "https://m.media-amazon.com/images/I/51zoYoumrzL._SL1200_.jpg" },
    { id: 8, name: "Sponges Pack", price: 2.5, category: "Essentials", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA4JxZ7D7JtSqXk6Y09IhCNg1oYA5HzV30dA&s" },
    { id: 9, name: "Room Freshener", price: 4.25, category: "Fragrance", image: "https://eu-images.contentstack.com/v3/assets/blt981357b24a92e763/bltba958c5fdccf9459/65843ef5a23dc8040ac8ec76/8041-570x380-aw-setx5-us-r0-min.jpeg" },
    { id: 11, name: "Mop Set", price: 6.99, category: "Tools", image: "https://img.drz.lazcdn.com/static/pk/p/77841ca28fd7163317ec1af7d3764db6.jpg_720x720q80.jpg" },
    { id: 12, name: "Broom & Dustpan", price: 5.49, category: "Tools", image: "https://www.zidello.pk/cdn/shop/files/Zidello_Self-Cleaning_Standing_Broom_and_Dustpan_Set.jpg?v=1735051072&width={width}" },
    { id: 13, name: "Iron Spray Starch", price: 3.25, category: "Laundry", image: "https://static-01.daraz.pk/p/6919de07b71cf68a7e3e7a0e4afbfd52.jpg" },
    { id: 14, name: "Cloth Softener", price: 4.75, category: "Laundry", image: "https://www.metro-online.pk/_next/image?url=https%3A%2F%2Fmetro-b2c.s3.ap-southeast-1.amazonaws.com%2Fproducts_images_new%2F12621295-0-M.jpg&w=3840&q=75" },
    { id: 15, name: "Bleach", price: 2.99, category: "Laundry", image: "https://i5.walmartimages.com/seo/Clorox-Disinfecting-Bleach-Regular-121-Ounce-Bottle_fb4cd656-4975-4d53-99af-671ebc5a5777_1.7e37c694e18b4d988f6f365af3104c22.jpeg" },
    { id: 16, name: "Kitchen Towels", price: 3.5, category: "Essentials", image: "https://lotus.pk/cdn/shop/files/Blue-530_1024x1024.jpg?v=1694251692" },
    { id: 17, name: "Plastic Wrap", price: 2.25, category: "Kitchen", image: "https://m.media-amazon.com/images/I/71mrs1y1lHL._AC_SL1500_.jpg" },
    { id: 18, name: "Aluminum Foil", price: 3.0, category: "Kitchen", image: "https://cdnimg.webstaurantstore.com/images/products/large/70764/2236668.jpg" },
    { id: 19, name: "Tissue Box", price: 2.75, category: "Essentials", image: "https://static-01.daraz.pk/p/2445220c350d36eff4b97bebdf79eec1.jpg" },
    { id: 20, name: "Scented Candles", price: 5.99, category: "Fragrance", image: "https://www.thebotanicalcandleco.co.uk/cdn/shop/files/P5280462_VSCO_1380x.jpg?v=1749481066" },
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
            Filter by Household Type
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

        {/* 🧽 Household Items */}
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
            Household Essentials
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
