import React from "react";

export default function Sidebar({
  brands,
  selectedBrands,
  toggleBrand,
  categories,
  selectedCategories,
  toggleCategory,
  showOfferOnly,
  setShowOfferOnly,
}) {
  return (
    <aside className="hidden md:block md:w-64 p-4 bg-white rounded-md shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Filters</h3>

      {/* Brand Filter */}
      {brands.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-semibold mb-2 text-gray-700">Brands</h4>
          <div className="space-y-2">
            {brands.map((b) => (
              <label
                key={b}
                className="flex items-center text-sm text-gray-600 cursor-pointer hover:text-yellow-600 transition"
              >
                <input
                  type="checkbox"
                  className="mr-2 accent-yellow-500"
                  checked={selectedBrands.includes(b)}
                  onChange={() => toggleBrand(b)}
                />
                {b}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Category Filter */}
      {categories.length > 0 && (
        <div className="border-t border-gray-200 pt-4">
          <h4 className="text-sm font-semibold mb-2 text-gray-700">Categories</h4>
          <div className="space-y-4">
            {categories.map((cat) => (
              <label
                key={cat}
                className="flex items-center text-sm text-gray-600 cursor-pointer hover:text-yellow-600 transition"
              >
                <input
                  type="checkbox"
                  className="mr-2 accent-yellow-500"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                />
                {cat}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Extra Options */}
      <div className="border-t border-gray-200 pt-4">
        <h4 className="text-sm font-semibold mb-2 text-gray-700">Options</h4>
        <label className="flex items-center text-sm text-gray-600 hover:text-yellow-600 cursor-pointer">
          <input
            type="checkbox"
            className="mr-2 accent-yellow-500"
            checked={showOfferOnly}
            onChange={(e) => setShowOfferOnly(e.target.checked)}
          />
          On Offer
        </label>
        <label className="flex items-center text-sm text-gray-600 mt-2 hover:text-yellow-600 cursor-pointer">
          <input type="checkbox" className="mr-2 accent-yellow-500" />
          Vegetarian
        </label>
      </div>
    </aside>
  );
}
