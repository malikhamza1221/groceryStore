import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { useCart } from "../components/CartContext";
import { PRODUCTS } from "../data/mockData";
import Slider from "../components/Slider";

export default function OcadoHomeMock() {
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [query, setQuery] = useState("");
  const [showOfferOnly, setShowOfferOnly] = useState(false);

  const { cart, addToCart } = useCart();

  const brands = Array.from(new Set(PRODUCTS.map((p) => p.brand)));
  const categories = Array.from(new Set(PRODUCTS.map((p) => p.category)));

  const toggleBrand = (b) =>
    setSelectedBrands((s) => (s.includes(b) ? s.filter((x) => x !== b) : [...s, b]));

  const toggleCategory = (c) =>
    setSelectedCategories((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]));

  const filtered = PRODUCTS.filter((p) => {
    const brandMatch = !selectedBrands.length || selectedBrands.includes(p.brand);
    const categoryMatch = !selectedCategories.length || selectedCategories.includes(p.category);
    const queryMatch = !query || p.name.toLowerCase().includes(query.toLowerCase());
    const offerMatch = !showOfferOnly || p.offer;
    return brandMatch && categoryMatch && queryMatch && offerMatch;
  });

  return (
    <div className="flex flex-col md:flex-row bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <Sidebar
        brands={brands}
        selectedBrands={selectedBrands}
        toggleBrand={toggleBrand}
        categories={categories}
        selectedCategories={selectedCategories}
        toggleCategory={toggleCategory}
        showOfferOnly={showOfferOnly}
        setShowOfferOnly={setShowOfferOnly}
      />

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 ">
        {/* Header + Slider + Search Input */}
<div className="flex flex-col sm:flex-row items-center justify-between mb-4 w-full gap-4 sm:gap-10">
  {/* Heading */}
 {/* <h1
  className="text-4xl sm:text-5xl md:text-6xl font-extrabold italic tracking-wide mb-2 sm:mb-0
             bg-clip-text text-transparent bg-linear-to-r from-purple-600 via-pink-500 to-purple-700
             drop-shadow-[0_3px_10px_rgba(236,72,153,0.4)] transition-transform hover:scale-105"
  style={{ fontFamily: 'Playfair Display, serif', letterSpacing: '0.06em' }}
>
  Ocado
</h1> */}




  {/* Search Input */}
 <div className="flex items-center w-full max-w-lg border border-gray-300 rounded-lg overflow-hidden shadow-sm">
  <input
  type="text"
  placeholder="Search products..."
  value={query}
  onChange={(e) => setQuery(e.target.value)}
  className="hidden lg:block w-full px-4 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-purple-400"
/>

  <button
    type="button"
    className="hidden lg:flex bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 items-center justify-center transition"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35m1.85-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  </button>
</div>


  {/* Slider */}
  <div className="flex-1 min-w-[200px] max-w-full">
    <Slider />
  </div>
</div>


        {/* Product Grid */}
        {filtered.length === 0 ? (
          <p className="text-gray-500">No products found.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="relative bg-white rounded-xl shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-1 border border-gray-100"
              >
                {product.offer && (
                  <span className="absolute top-2 left-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-md">
                    {product.offer} OFF
                  </span>
                )}

                <div className="w-full h-40 bg-gray-100 flex items-center justify-center rounded-t-xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-contain h-32 transition-transform duration-300 hover:scale-110"
                  />
                </div>

                <div className="p-4">
                  <h3 className="text-base font-semibold text-gray-800 truncate">{product.name}</h3>
                  <p className="text-sm text-gray-500">{product.brand}</p>
                  <div className="flex justify-between items-center mt-2">
                    <p className="text-yellow-600 font-bold text-lg">
                      ${Number(product.price).toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => addToCart({ ...product, price: Number(product.price) })}
                    className="mt-3 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-medium transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
