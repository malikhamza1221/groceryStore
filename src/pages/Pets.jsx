import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


export default function Pets() {
  const { cart, addToCart, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
const navigate = useNavigate();

  // 🐾 Pets Products List
  const products = [
    { id: 1, name: "Dog Food - Beef Flavor", price: 6.99, category: "Dog Food", image: "https://img.drz.lazcdn.com/static/pk/p/6ea35859c6fd4a2321da9fed65e537e7.jpg_720x720q80.jpg" },
    { id: 2, name: "Cat Food - Salmon", price: 5.75, category: "Cat Food", image: "https://static-01.daraz.pk/p/59bc880288e8fae8cb4eee1162e0de27.jpg" },
    { id: 3, name: "Bird Seeds Mix", price: 3.5, category: "Bird Supplies", image: "https://img.drz.lazcdn.com/static/pk/p/323e60222d7eab359d6f8bdaebf9a116.jpg_720x720q80.jpg" },
    { id: 4, name: "Fish Flakes", price: 2.99, category: "Aquatic", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6iQ9OhldfG_RZO4bY0-GwBn-Or1CAvmVOAQ&s" },
    { id: 5, name: "Dog Chew Toy", price: 4.49, category: "Toys", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ88RBT6jqy2wQR7ejg47M0jY46geC1Sk5dw&s" },
    { id: 6, name: "Cat Scratching Post", price: 8.75, category: "Toys", image: "https://media.istockphoto.com/id/1440280890/photo/bengal-cat-on-a-scratching-post-in-the-background-of-the-living-room.jpg?s=612x612&w=0&k=20&c=yAA7g57v5GVtmHUCwm0tMno1fEQNc40qFKP4qp1M6eQ=" },
    { id: 7, name: "Dog Shampoo", price: 6.25, category: "Grooming", image: "https://purr.pk/wp-content/uploads/2024/05/Paw-Comfort-German-Shepherd-Dog-Shampoo-300ml.png" },
    { id: 8, name: "Cat Comb", price: 3.99, category: "Grooming", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU5ozL79MxkPJXdTPggkjHJeuCKX9iJc_D-Q&s" },
    { id: 9, name: "Bird Cage Cleaner", price: 5.25, category: "Cleaning", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfsUVWgOK6EF5i_TZXeRwDD6kJUM8Y77gLmA&s" },
    { id: 10, name: "Aquarium Filter", price: 12.5, category: "Aquatic", image: "https://static-01.daraz.pk/p/4d553974f11f9668d51fd4c4fc57b242.jpg" },
    { id: 11, name: "Dog Collar", price: 4.75, category: "Accessories", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwO0lOVRj-UhdKxi0czYZDD5EkTNvptQmINA&s" },
    { id: 12, name: "Cat Collar Bell", price: 3.25, category: "Accessories", image: "https://petsone.pk/wp-content/uploads/2024/01/IMG_E7162-removebg-preview.jpg" },
    { id: 13, name: "Dog Bed", price: 14.99, category: "Bedding", image: "https://www.petshub.pk/wp-content/uploads/2019/06/dogs-bed-300x300.jpg" },
    { id: 14, name: "Cat Blanket", price: 9.5, category: "Bedding", image: "https://thebowpoint.pk/cdn/shop/files/WhatsApp_Image_2025-05-28_at_4.29.25_AM.jpg?v=1748432712&width=533" },
    { id: 15, name: "Pet Carrier Bag", price: 11.25, category: "Travel", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSihCe_3KhbuuBbRv5AAmc8bpXPfHH6yFkD1A&s" },
    { id: 16, name: "Pet Travel Water Bottle", price: 6.99, category: "Travel", image: "https://m.media-amazon.com/images/I/71w8Lzd67EL._AC_SL1500_.jpg" },
    { id: 17, name: "Dog Treats Pack", price: 4.25, category: "Snacks", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXulOgKE9rxd0ZNY-PxovOYr0M2C5ImUeVag&s" },
    { id: 18, name: "Cat Biscuits", price: 3.99, category: "Snacks", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKFp_HYtgEIlSoKcy3QRSSDykkgPFyV3razQ&s" },
    { id: 19, name: "Bird Perch Stand", price: 7.49, category: "Bird Supplies", image: "https://img.drz.lazcdn.com/static/pk/p/a705b87d777ad0205cfc05cbd4a41444.jpg_720x720q80.jpg " },
    { id: 20, name: "Aquarium Plants Set", price: 10.25, category: "Aquatic", image: "https://m.media-amazon.com/images/I/81ZHMMW8JXL._AC_SL1500_.jpg" },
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
        {/* 🐾 Sidebar */}
        <aside className="md:w-1/4 w-full border-r border-gray-200 p-4 bg-[linear-gradient(to_bottom,#fafafa,#eeeeee)]">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Filter by Pet Category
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

        {/* 🐶 Product Section */}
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
            Pet Supplies & Accessories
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
