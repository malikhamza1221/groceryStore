import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";



export default function PersonalCare() {
  const { cart, addToCart, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
const navigate = useNavigate();

  // 🧴 Personal Care Products
  const products = [
    { id: 1, name: "Toothpaste", price: 1.99, category: "Oral Care", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPpz4DbkwsXoHlc20sjSg6JuMlGsS3u937PA&s" },
    { id: 2, name: "Toothbrush Set", price: 3.49, category: "Oral Care", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcB_B4T0PApfRnD12nO4YHm-y_CWnhNwEE1w&s" },
    { id: 3, name: "Shampoo", price: 4.25, category: "Hair Care", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStNTjELvqxm0pocsxiNQAsrd_Y5Uj57h4_4A&s" },
    { id: 4, name: "Conditioner", price: 4.5, category: "Hair Care", image: "https://images.ctfassets.net/ya8mvjlg9l8b/5zK4cACMC2Bm72z4PjRfVL/865560ac11b2f072023dcb761da98021/coconut-milk-conditioner-13oz-FOP-cloudy-gradient.webp" },
    { id: 5, name: "Hair Oil", price: 5.25, category: "Hair Care", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGaAUmX09RfC3aHnOo1Ws1_MPRUmqBzOmFkw&s" },
    { id: 6, name: "Body Wash", price: 3.99, category: "Body Care", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdI0x1epaZhCM7EeBXFe6Y1HJnvhUDfMmkFw&s" },
    { id: 7, name: "Bar Soap", price: 2.25, category: "Body Care", image: "https://shopatshams.com.pk/cdn/shop/products/011111016217-1767387-png.png.ulenscale.985x985_900x.png?v=1669637454" },
    { id: 8, name: "Hand Sanitizer", price: 1.99, category: "Body Care", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSts45nO_YLurHnsPBR4lRzpVntE7xJeevAcw&s" },
    { id: 9, name: "Deodorant", price: 3.75, category: "Fragrance", image: "https://static.beautytocare.com/cdn-cgi/image/width=1600,height=1600,f=auto/media/catalog/product//d/o/dove-original-48h-anti-perspirant-deodorant-stick-40ml.jpg" },
    { id: 10, name: "Perfume", price: 6.99, category: "Fragrance", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbhvCI8iSSEhWgOHHfLPQNpYnNlfBRtTGrkw&s" },
    { id: 11, name: "Face Wash", price: 4.49, category: "Skin Care", image: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/him/him50047/y/29.jpg" },
    { id: 12, name: "Moisturizer", price: 5.75, category: "Skin Care", image: "https://merryderma.com.pk/wp-content/uploads/2022/07/CeraVe-Moisturizing-Cream-16oz-jar.webp" },
    { id: 13, name: "Sunscreen", price: 6.25, category: "Skin Care", image: "https://dermasation.com/cdn/shop/files/Hydrating-mineral-sun-screen-spf-50.jpg?v=1758203913" },
    { id: 14, name: "Shaving Cream", price: 3.5, category: "Grooming", image: "https://static-01.daraz.pk/p/26eebb16ffa9bf1de30e47ae5ee29d7d.jpg" },
    { id: 15, name: "Razor Set", price: 4.99, category: "Grooming", image: "https://m.media-amazon.com/images/I/51rQ3axTTNL._SL500_.jpg" },
    { id: 16, name: "Nail Clipper", price: 2.75, category: "Grooming", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL4dLorI314x9WzHSYOV6a7w0vocqdahW4SQ&s" },
    { id: 17, name: "Cotton Pads", price: 2.25, category: "Essentials", image: "https://ameena.pk/cdn/shop/files/50_pcs_Rainbow_Makeup_Removal_Cotton_Pad.webp?v=1733928070" },
    { id: 18, name: "Wet Wipes", price: 2.99, category: "Essentials", image: "https://ik.imagekit.io/mjs/images/thumbs/0005492_baby-wet-wipes_625.jpeg" },
    { id: 19, name: "Lip Balm", price: 2.5, category: "Skin Care", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR063j0Y0ZFkkyfVOnVcjRfkZAzQYNMSf9JYA&s" },
    { id: 20, name: "Body Lotion", price: 5.25, category: "Body Care", image: "https://goldenpearl.com.pk/cdn/shop/files/Deep_Moisture_lotion_400_ml.jpg?v=1757392566" },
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

        {/* 🧴 Product Section */}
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
            Personal Care Essentials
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
