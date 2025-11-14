import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Beauty() {
  const { cart, addToCart, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
const navigate = useNavigate();

  //  Beauty Products List........................................................................................

  const products = [
    { id: 1, name: "Foundation", price: 9.99, category: "Face Makeup", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTesQMaopRJZRxoTauMFIIu292WohyFtNPRrw&s" },
    { id: 2, name: "Concealer", price: 7.49, category: "Face Makeup", image: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/mby/mby25925/y/18.jpg" },
    { id: 3, name: "Compact Powder", price: 8.25, category: "Face Makeup", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrwCOJOFO9z8hslWCjCIVVHLfS9QBTmuzhdA&s" },
    { id: 4, name: "Blush", price: 6.75, category: "Face Makeup", image: "https://www.thepetalsbeauty.com/cdn/shop/files/Liquid_Blush_Rose_pink_-_The_Petals_Beauty-4870916.jpg?v=1729596693" },
    { id: 5, name: "Highlighter", price: 9.49, category: "Face Makeup", image: "https://flyingcart.pk/cdn/shop/files/image_1_b071b4de-908c-4bcf-bf23-11352d7a3a62.jpg?v=1738572937" },
    { id: 6, name: "Lipstick", price: 5.75, category: "Lips", image: "https://www.urbanbeauty.pk/cdn/shop/files/MatteLipGlossLiquidLipstick_Packof6_754x.jpg?v=1734438189" },
    { id: 7, name: "Lip Gloss", price: 4.99, category: "Lips", image: "https://reana.pk/cdn/shop/files/GLG943_prod_img_1920x_6e2af988-6004-47b1-b2e7-5b8c3ce4ac37.webp?v=1753427220&width=1946" },
    { id: 8, name: "Lip Balm", price: 3.25, category: "Lips", image: "https://dubuypk.com/cdn/shop/files/vaseline-lip-therapy-lip-balm-tin-rosy-lips-20g_600x600.webp?v=1749726723" },
    { id: 9, name: "Eyeliner", price: 4.5, category: "Eyes", image: "https://m.media-amazon.com/images/I/81A9IhFo7dL._SL1500_.jpg" },
    { id: 10, name: "Mascara", price: 6.99, category: "Eyes", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM-dmKZ9ZJMPUNJ3RTug7tULgVnScQnmMiYg&s" },
    { id: 11, name: "Eyeshadow Palette", price: 12.49, category: "Eyes", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScaQ5dB2xO8NJ9qvyuDFgkMhyEbDf18O0A5A&s" },
    { id: 12, name: "Makeup Remover", price: 5.25, category: "Skin Care", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmZv7eQ2jwHhsIU6DbjKMgNH1w3BlhE2WNFg&s" },
    { id: 13, name: "Face Serum", price: 10.5, category: "Skin Care", image: "https://rivaj-uk.com/cdn/shop/files/Vitamin-C_84042348-7ee5-4385-bb03-71ba64f606db.jpg?v=1745997407" },
    { id: 14, name: "Moisturizing Cream", price: 8.25, category: "Skin Care", image: "https://saeedghani.pk/cdn/shop/files/Cream50g_1024x1024.webp?v=1759689408" },
    { id: 15, name: "Perfume Spray", price: 14.99, category: "Fragrance", image: "https://media.istockphoto.com/id/1158358904/photo/spraying-perfume-on-dark-background-closeup-image.jpg?s=612x612&w=0&k=20&c=FgO1tJIxW_fVH0e7YHb-oMb_iDshELnMR6qXGILQFcU=" },
    { id: 16, name: "Body Mist", price: 9.5, category: "Fragrance", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7pTHIfDII_8dqgggicZDf5rS6pEfAnx6ZNA&s" },
    { id: 17, name: "Makeup Brushes Set", price: 13.75, category: "Tools", image: "https://img.drz.lazcdn.com/static/pk/p/805d55d7e0ebda60daf9ec0d2ad8e4ab.jpg_720x720q80.jpg" },
    { id: 18, name: "Beauty Blender", price: 4.25, category: "Tools", image: "https://beautyiconbymn.com/cdn/shop/files/Anday.png?v=1715967972&width=2048" },
    { id: 19, name: "Makeup Pouch", price: 7.75, category: "Accessories", image: "https://eveen.pk/cdn/shop/files/WhatsAppImage2023-07-03at9.42.03PM.jpg?v=1714153289" },
    { id: 20, name: "Mirror Compact", price: 3.99, category: "Accessories", image: "https://img.drz.lazcdn.com/static/pk/p/17c303c5c99f0fc6db575045ec0344f5.jpg_720x720q80.jpg" },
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
        {/*  Sidebar................................................................................................. */}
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

          {/* 🛒 Cart Summary ...................................................................................*/}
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

        {/* 💄 Product Section..................................................................................... */}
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
            Beauty & Makeup Collection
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
