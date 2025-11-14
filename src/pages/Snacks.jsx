import React, { useState } from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


export default function Snacks() {
  const { cart, addToCart, clearCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");

  // 🍪 Snacks Products
  const products = [
    { id: 1, name: "Potato Chips", price: 2.99, category: "Chips", image: "https://www.lays.com/sites/lays.com/files//lays%20new%20recipe%20%281%29_0.png" },
    { id: 2, name: "Salted Peanuts", price: 3.49, category: "Nuts", image: "https://lahorebasket.com/cdn/shop/files/super-crisp-peanuts-salted-30-gm-636703.jpg?v=1737619802" },
    { id: 3, name: "Chocolate Cookies", price: 4.25, category: "Cookies", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYLreq-yJJI_kwZcsQY01amlDTO4EIRMm7VQ&s" },
    { id: 4, name: "Popcorn", price: 2.5, category: "Popcorn", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYLreq-yJJI_kwZcsQY01amlDTO4EIRMm7VQ&s" },
    { id: 5, name: "Nachos", price: 3.99, category: "Chips", image: "https://mojo.generalmills.com/api/public/content/MJYMoQ0lUkezBkK5ql2cSg_gmi_hi_res_jpeg.jpeg?v=c5e8a159&t=16e3ce250f244648bef28c5949fb99ff" },
    { id: 6, name: "Energy Bar", price: 2.75, category: "Bars", image: "https://article.images.consumerreports.org/image/upload/w_652,f_auto,q_auto,ar_16:9,c_lfill/v1733435022/prod/content/dam/CRO-Images-2024/Magazine/CR-Magazine-InlineHero-Energy-Bars-Jan-Feb25-1224" },
    { id: 7, name: "Trail Mix", price: 4.99, category: "Nuts", image: "https://i0.wp.com/fortheloveofcooking.net/wp-content/uploads/2016/07/DSC_5368Sweet-and-Salty-Trail-Mix-1.jpg?resize=1060%2C702&ssl=1" },
    { id: 8, name: "Pretzels", price: 3.25, category: "Crunchy", image: "https://www.marketsatshrewsbury.com/wp-content/uploads/2023/06/pretzel-1.jpeg" },
    { id: 9, name: "Wafers", price: 2.45, category: "Cookies", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwFP8cVHNCfD-Y80hLGOtrrl93dkxnbc5hsA&s" },
    { id: 10, name: "Honey Roasted Almonds", price: 5.75, category: "Nuts", image: "https://media.bluediamond.com/uploads/2022/11/02165633/snack-almonds-classic-honey-roasted.png" },
    { id: 11, name: "Corn Chips", price: 3.15, category: "Chips", image: "https://www.therawchef.com/content/images/2023/07/raw-food-recipe-dehydrated-corn-chips-1.jpg" },
    { id: 12, name: "Peanut Butter Bites", price: 4.5, category: "Bars", image: "https://thebananadiaries.com/wp-content/uploads/2021/02/3-ingredient-peanut-butter-oatmeal-bites_0561.jpg" },
    { id: 13, name: "Crackers", price: 3.0, category: "Crunchy", image: "https://m.media-amazon.com/images/I/719BEa7MUML._SL1500_.jpg" },
    { id: 14, name: "Granola Bar", price: 2.85, category: "Bars", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzWItqbfmc-mt4jADoxU2wbHoTxzRkIQuEEQ&s" },
    { id: 15, name: "Spicy Chips", price: 3.25, category: "Chips", image: "https://wildcatvoice.org/wp-content/uploads/2023/09/spicychipssanantonio.jpg" },
    { id: 16, name: "Caramel Popcorn", price: 3.75, category: "Popcorn", image: "https://www.cook2eatwell.com/wp-content/uploads/2020/09/Caramel-Popcorn-Image.jpg" },
    { id: 17, name: "Cheese Balls", price: 2.99, category: "Crunchy", image: "https://shop.herrs.com/cdn/shop/files/herrs-cheese-ball-barrel-17-oz-lifestyle_1200x1200.png?v=1730929629" },
    { id: 18, name: "Protein Bar", price: 4.99, category: "Bars", image: "https://media.post.rvohealth.io/wp-content/uploads/2025/02/best-protein-bars-tast-tested-1200x628-facebook.jpg" },
    { id: 19, name: "Mini Donuts", price: 5.25, category: "Sweet", image: "https://libertypublicmarketsd.com/wp-content/uploads/2022/03/49B3EE65-840E-47F7-B543-941608614F7A.jpeg" },
    { id: 20, name: "Cupcakes", price: 6.49, category: "Sweet", image: "https://ichef.bbci.co.uk/food/ic/food_16x9_1600/recipes/cupcakes_93722_16x9.jpg" },
  ];

  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col md:flex-row">
        {/* 🧭 Sidebar */}
        <aside className="md:w-1/4 w-full border-r border-gray-200 p-4 bg-[linear-gradient(to_bottom,#fafafa,#eeeeee)]">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Filter by Snack Type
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

        {/* 🍪 Snacks Section */}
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
            Crunchy & Sweet Snacks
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
