import React from "react";
import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-3">OcadoHome</h2>
          <p className="text-sm leading-relaxed">
            Your one-stop online grocery and household store — fresh, fast, and reliable.
            Shop smarter, live better with OcadoHome.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-yellow-400 transition">About Us</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Contact</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">FAQs</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Return Policy</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Popular Categories</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-yellow-400 transition">Groceries</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Fruits & Vegetables</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Dairy Products</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Bakery</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Household</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Get in Touch</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-yellow-400" /> support@ocadohome.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-yellow-400" /> +92 300 1234567
            </li>
          </ul>
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-yellow-400 transition"><Facebook /></a>
            <a href="#" className="hover:text-yellow-400 transition"><Instagram /></a>
            <a href="#" className="hover:text-yellow-400 transition"><Twitter /></a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} OcadoHome.Made with ❤️ by |Malik Hamza|.
      </div>
    </footer>
  );
}
