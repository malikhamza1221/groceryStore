import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Info } from "lucide-react";

export default function AboutSmartPass() {
  const navigate = useNavigate();

  const benefits = [
    "Unlimited deliveries on eligible orders",
    "Priority delivery slots",
    "Exclusive discounts and deals",
    "Early access to new products",
    "Flexible subscription options",
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white p-6">
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 bg-linear-to-r from-purple-100 to-pink-100 
                   text-purple-700 px-4 py-2 rounded-md border border-purple-200 
                   hover:from-purple-200 hover:to-pink-200 transition-all font-semibold shadow-sm mb-4"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      {/* ℹ️ Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-yellow-600 flex justify-center items-center gap-2">
          <Info className="text-purple-500 w-7 h-7" /> About Smart Pass
        </h1>
        <p className="text-gray-500">Everything you need to know about our subscription service.</p>
      </div>

      {/* Benefits Section */}
      <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Benefits of Smart Pass:</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
          {benefits.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <p className="text-gray-700 mb-6">
          Smart Pass is designed for regular shoppers who want convenience, savings, and
          priority access to our services. Choose the plan that fits your lifestyle and enjoy
          seamless shopping every week!
        </p>

        <div className="text-center">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-800 font-semibold py-2 px-4 rounded-md transition">
            Learn More & Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}
