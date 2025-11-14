import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


export default function Dairy() {
  const { cart, addToCart, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
const navigate = useNavigate();

  // 🥛 Dairy Products List
  const products = [
    { id: 1, name: "Fresh Milk", price: 2.5, category: "Milk", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJGlJhrV3IVTOuqduyFhAMZ_Sb13PPxuVeWg&s" },
    { id: 2, name: "Low Fat Milk", price: 2.75, category: "Milk", image: "https://media.naheed.pk/catalog/product/cache/2f2d0cb0c5f92580479e8350be94f387/1/0/1016470-1.jpg" },
    { id: 3, name: "Butter", price: 3.5, category: "Butter", image: "https://www.fresh-street.com/cdn/shop/collections/butter.webp?v=1730277675" },
    { id: 4, name: "Salted Butter", price: 3.75, category: "Butter", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJtFNFRi8oQi7qAb7tNQwqrwdAqtCzYPN1pQ&s" },
    { id: 5, name: "Greek Yogurt", price: 4.25, category: "Yogurt", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlI650obq419r5GrC2CqtbAJJsWeqm3U5Fuw&s" },
    { id: 6, name: "Plain Yogurt", price: 3.0, category: "Yogurt", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6xRvka2BndExpvPcP-bc73mFwmZm1YLk-1Q&s" },
    { id: 7, name: "Cheddar Cheese", price: 5.25, category: "Cheese", image: "https://www.adamsestore.com/cdn/shop/files/002CheddarCheese100_b18b4626-b9d3-4dc9-9d4a-acd06597ad87.jpg?v=1728032429" },
    { id: 8, name: "Mozzarella Cheese", price: 5.75, category: "Cheese", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvKjYjVFN2tWU83UY4rGnJe07rIm8wLuUzyw&s" },
    { id: 9, name: "Cream Cheese", price: 4.5, category: "Cheese", image: "https://restomart.pk/wp-content/uploads/2024/10/11-puck-cream-500g-en.webp" },
    { id: 10, name: "Whipping Cream", price: 4.0, category: "Cream", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkmXM-gghtNppXkxjFV1vlwpYECfWL4Iye2A&s" },
    { id: 11, name: "Sour Cream", price: 3.99, category: "Cream", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ42q_sSLcL1mYd9esxbn-CopNeAs5TWKbhDA&s" },
    { id: 12, name: "Ghee", price: 6.5, category: "Butter", image: "https://m.media-amazon.com/images/I/91CVt92XwkL._SL1500_.jpg" },
    { id: 13, name: "Chocolate Milk", price: 2.99, category: "Milk", image: "https://media.naheed.pk/catalog/product/cache/2f2d0cb0c5f92580479e8350be94f387/1/1/1133501-rpl-1.jpg" },
    { id: 14, name: "Strawberry Yogurt", price: 3.25, category: "Yogurt", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBFB2LvLXLo1QgwoVEngY1K8rCq6HLlMNf0Q&s" },
    { id: 15, name: "Cottage Cheese", price: 4.75, category: "Cheese", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBPhoRYHlZZ1DzR3_bByZRRWo221yZtTAQrQ&s" },
    { id: 16, name: "Heavy Cream", price: 4.9, category: "Cream", image: "https://m.media-amazon.com/images/I/81IXuLQMQCL._SL1500_.jpg" },
    { id: 17, name: "Flavored Milk Pack", price: 3.99, category: "Milk", image: "https://images.deliveryhero.io/image/darsktores-pk/42VITQ.jpg?height=480" },
    { id: 18, name: "Butter Milk", price: 2.5, category: "Milk", image: "https://5.imimg.com/data5/BY/FI/UR/SELLER-14448477/c2istwnweaervzw-jpg.jpg" },
    { id: 19, name: "Paneer", price: 5.25, category: "Cheese", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSszp3MMUMdoyKXj3E05AaHCEhJJDlJDLsIgw&s" },
    { id: 20, name: "Probiotic Yogurt", price: 4.99, category: "Yogurt", image: "https://www.marsonline.pk/wp-content/uploads/2017/04/activia-fruit-yogurt-120gmx4.jpg" },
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
            Filter by Dairy Type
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

        {/* 🧈 Dairy Items */}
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
            Dairy & Milk Products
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
