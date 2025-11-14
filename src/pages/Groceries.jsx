import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


export default function Cart() {
  const { cart, addToCart, removeFromCart, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
const navigate = useNavigate();

  // 🛍️ Demo Products
  const products = [
    { id: 1, name: "Fresh Apples", price: 3.99, category: "Fruits", image: "https://images.immediate.co.uk/production/volatile/sites/30/2020/08/apples-in-basket-title-dffeea4.jpg" },
    { id: 2, name: "Bananas", price: 2.49, category: "Fruits", image: "https://blog-images-1.pharmeasy.in/blog/production/wp-content/uploads/2021/01/30152155/shutterstock_518328943-1.jpg" },
    { id: 3, name: "Whole Wheat Bread", price: 1.99, category: "Bakery", image: "https://static.tossdown.com/images/516137f6-8bcb-4b5c-a2fc-caa6c2b2fb98.webp" },
    { id: 4, name: "Croissants", price: 2.99, category: "Bakery", image: "https://sarahsvegankitchen.com/wp-content/uploads/2024/05/Vegan-Croissants-1.jpg" },
    { id: 5, name: "Milk 1L", price: 1.49, category: "Dairy", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZKza0217a2j9bsOJLjD-zoOQu8aP8674i9Q&s" },
    { id: 6, name: "Cheddar Cheese", price: 4.5, category: "Dairy", image: "https://starcheese.com.pk/wp-content/uploads/2021/10/cheddar-cheese-1kg.png" },
    { id: 7, name: "Chocolate Cookies", price: 3.25, category: "Snacks", image: "https://www.anasbakingchronicles.com/wp-content/uploads/2019/08/0646-White-Chocolate-Chip-Cookies-blog-2.jpg" },
    { id: 8, name: "Salted Chips", price: 2.75, category: "Snacks", image: "https://www.hkarimbuksh.com/cdn/shop/products/pepsi-cola-international-pvt-ltd-lays-salted-potato-chips-27g-6952955805825_1800x.jpg?v=1629529728" },
    { id: 9, name: "Laundry Detergent", price: 5.99, category: "Household", image: "https://cdn.thewirecutter.com/wp-content/media/2024/01/laundry-detergent-2048px-5523-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp" },
    { id: 10, name: "Dish Soap", price: 2.49, category: "Household", image: "https://cdn.thewirecutter.com/wp-content/media/2025/07/BEST-DISH-SOAPS-06248-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp" },
    { id: 11, name: "Toothpaste", price: 1.99, category: "Personal Care", image: "https://i-cf65.ch-static.com/content/dam/cf-consumer-healthcare/sensodyne/en_AE/Packshot_update/Fluoride/SSD_GNE_KSA_Fluoride_75ml_440x256.png?auto=format" },
    { id: 12, name: "Shampoo", price: 3.99, category: "Personal Care", image: "https://conaturalintl.com/cdn/shop/collections/Shampoos.jpg?v=1614671464" },
    { id: 13, name: "Lip Balm", price: 2.5, category: "Beauty", image: "https://delesh.com.pk/cdn/shop/files/lip_balm_rose_2.jpg?v=1753960149&width=1500" },
    { id: 14, name: "Face Wash", price: 3.99, category: "Beauty", image: "https://beautycharms.pk/cdn/shop/files/OrganicFoamFacewashinPakistan.webp?v=1703880261" },
    { id: 15, name: "Cat Food", price: 6.49, category: "Pets", image: "https://petsemporium.pk/cdn/shop/files/LaMitoPremiumAdultCatFoodChickenbyPetsEmporium.jpg?v=1703169902" },
    { id: 16, name: "Dog Treats", price: 5.99, category: "Pets", image: "https://s7d2.scene7.com/is/image/PetSmart/1411685" },
    { id: 17, name: "Baby Wipes", price: 2.25, category: "Baby", image: "https://media.naheed.pk/catalog/product/cache/57044254b6ba66615c533891fd7cf70f/1/1/1172768-1.jpg" },
    { id: 18, name: "Baby Lotion", price: 3.5, category: "Baby", image: "https://pk.herbion.com/cdn/shop/files/baby-loction-3.jpg?v=1696936238https://via.placeholder.com/100" },
    { id: 19, name: "Cereal", price: 3.99, category: "Groceries", image: "https://m.media-amazon.com/images/I/919x+zfRWLL._AC_UF894,1000_QL80_.jpg" },
    { id: 20, name: "Olive Oil", price: 7.99, category: "Groceries", image: "https://www.tatasimplybetter.com/cdn/shop/files/DSC09606_2048x2048.jpg?v=1734608321" },
  ];

  // 🧭 Category filter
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
        <aside className="md:w-1/4 w-full border-r border-gray-200 p-4 bg-[linear-gradient(to_bottom,#f7f7f7,#eaeaea)]">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Filter by Category</h2>
          <ul className="space-y-2">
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

        {/* 🧃 Products Section */}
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
            Shop Products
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
