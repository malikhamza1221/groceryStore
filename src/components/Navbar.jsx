import React, { useState } from "react";
import {
  Search,
  ShoppingCart,
  Truck,
  Home,
  BookOpen,
  Tag,
  Package,
  Store,
  Sun,
  HelpCircle,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cart } = useCart();
  const navigate = useNavigate();

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart
    .reduce((sum, item) => sum + item.price * item.qty, 0)
    .toFixed(2);

  // ✅ MENU DROPDOWNS (Desktop)
  const menu = [
    {
      title: "Browse Shop",
      options: ["Fruits", "Bakery", "Drinks", "Snacks", "Household"],
    },
    {
      title: "Favourites",
      options: ["Saved", "Quick", "RecentlyViewed"],
    },
    {
      title: "Offers",
      options: ["HalfPriceDeals", "3 for £12", "WeeklySavings"],
    },
    {
      title: "Inspire Me",
      options: ["Recipes", "Trending", "MealIdeas"],
    },
    {
      title: "Easy Shopping",
      options: ["Smartreorder", "ShoppingLists", "DeliveryPass"],
    },
    {
      title: "Smart Pass",
      options: ["About Smart Pass", "Benefits", "Register"],
    },
  ];

  // ✅ Top bar links (desktop + mobile)
  const topLinks = [
    { name: "Home", path: "/", icon: <Home className="w-4 h-4" /> },
    { name: "Recipes", path: "/recipes", icon: <BookOpen className="w-4 h-4" /> },
    { name: "Half Price", path: "/halfPriceDeals", icon: <Tag className="w-4 h-4" />, badge: true },
    { name: "Any 3 for £12", path: "/3-for-pound12", icon: <Tag className="w-4 h-4" /> },
    { name: "Fill your Freezer", path: "/fill-your-freezer", icon: <Package className="w-4 h-4" /> },
    { name: "M&S at Ocado", path: "/MAnd-SAt-Ocado", icon: <Store className="w-4 h-4" /> },
    { name: "Summer", path: "/summer", icon: <Sun className="w-4 h-4 text-yellow-600" /> },
    { name: "Help Centre", path: "/Help-Center", icon: <HelpCircle className="w-4 h-4" /> },
  ];

  return (
    <div className="w-full border-b border-gray-200">

      {/* 🔹 Top bar - Desktop & Mobile */}
      <div className="flex flex-wrap justify-center items-center bg-gray-100 text-[14px] px-4 md:px-20 py-2 text-gray-700 gap-4">
      <Link
  to="/"
  className="flex items-center gap-2 text-4xl sm:text-5xl font-bold italic 
  bg-clip-text text-transparent bg-linear-to-r from-purple-600 via-pink-500 to-purple-700
  font-[Playfair_Display] tracking-normal drop-shadow-lg"
>
  Ocado
</Link>


        {/* Desktop Links */}
        <div className="hidden md:flex gap-4 flex-wrap">
          {topLinks.map((link, i) => (
            <Link
              key={i}
              to={link.path}
              className={`flex items-center gap-1 px-2 py-1 rounded-sm hover:text-purple-700 transition ${
                link.badge ? "bg-red-600 text-white hover:bg-red-700" : ""
              } text-sm`}
            >
              {link.icon} {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden ml-auto text-gray-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* 🔹 Middle Navbar */}
      <div className="flex flex-wrap md:flex-nowrap justify-between items-center px-4 sm:px-6 md:px-20 py-3 bg-white gap-3 border-b border-gray-200">
       <div className="grow order-3 md:order-2 w-full md:w-[45%] bg-linear-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl shadow-lg text-center text-sm font-semibold tracking-wide">
  💖 Exclusive: Join SmartPass for Free Delivery + Weekly Deals
</div>


        {/* Buttons / Cart */}
        <div className="flex flex-wrap justify-center md:justify-end items-center gap-2 order-2 md:order-3 w-full md:w-auto text-sm font-medium">
          <Link to="/Login">
            <button className="bg-purple-700 text-white px-4 py-2 rounded-md hover:bg-purple-800 transition text-xs sm:text-sm">
              Log in
            </button>
          </Link>
          <Link to="/Register">
            <button className="bg-purple-700 text-white px-4 py-2 rounded-md hover:bg-purple-800 transition text-xs sm:text-sm">
              Register
            </button>
          </Link>
          <Link to="/BookDelivery">
            <button className="flex items-center gap-1 border border-purple-700 text-purple-700 px-3 py-2 rounded-md hover:bg-purple-50 transition text-xs sm:text-sm">
              <Truck className="w-4 h-4" /> Book delivery
            </button>
          </Link>

          <Link
            to="/cart"
            className="flex items-center gap-1 border border-gray-300 px-3 py-2 rounded-md hover:bg-gray-50 transition relative text-xs sm:text-sm"
          >
            <ShoppingCart className="w-4 h-4" />
            <div className="flex flex-col leading-tight">
              <span>£{totalPrice}</span>
              <span className="text-gray-500 text-xs">Items: {totalItems}</span>
            </div>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={() => navigate("/cart")}
            className="bg-yellow-300 text-gray-800 px-3 py-2 rounded-md font-semibold hover:bg-yellow-400 transition text-xs sm:text-sm"
          >
            Checkout
            <span className="block text-xs font-normal">Min spend £40</span>
          </button>
        </div>
      </div>

      {/* 🔹 Bottom Dropdown - Desktop */}
      <div className="hidden md:block relative bg-gray-50 border-t border-gray-200 text-sm text-gray-700">
        <div className="flex flex-wrap justify-center items-center gap-12 px-4 lg:px-12 py-2">
          {menu.map((item, index) => (
            <div
              key={index}
              className="relative"
              onMouseEnter={() => {
                if (openDropdown !== index) setOpenDropdown(index);
              }}
              onMouseLeave={() => {
                if (openDropdown !== index) setOpenDropdown(null);
              }}
            >
              <button
                className="flex items-center gap-1 font-medium hover:text-purple-700 transition-colors text-xs sm:text-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown(openDropdown === index ? null : index);
                }}
              >
                {item.title}
                <ChevronDown
                  className={`w-4 h-4 mt-0.5 transition-transform ${
                    openDropdown === index ? "rotate-180 text-purple-700" : ""
                  }`}
                />
              </button>

              {openDropdown === index && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg w-56 py-2 z-50 animate-fadeIn"
                  onMouseEnter={() => setOpenDropdown(index)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <h4 className="px-4 pb-2 text-gray-800 font-semibold border-b">
                    Filter by {item.title}
                  </h4>
                  <div className="flex flex-col p-2">
                    {item.options.map((opt, i) => {
                      const path = `/${opt
                        .toLowerCase()
                        .replace(/ & /g, "-")
                        .replace(/£/g, "pound")
                        .replace(/\s+/g, "-")}`;

                      return (
                        <Link
                          key={i}
                          to={path}
                          className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-700 rounded transition text-xs sm:text-sm"
                          onClick={() => setOpenDropdown(null)}
                        >
                          {opt}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 🔹 Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 animate-fadeIn">
          <ul className="flex flex-col gap-2 px-4 py-3 text-gray-700 text-sm">
            {topLinks.map((link, i) => (
              <li key={i}>
                <Link
                  to={link.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md hover:bg-purple-50 hover:text-purple-700 transition ${
                    link.badge ? "bg-red-600 text-white hover:bg-red-700" : ""
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.icon} {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
