import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Benefits() {
  const navigate = useNavigate();

  // ✅ List of Smart Pass Benefits
  const benefits = [
    {
      title: "Unlimited Deliveries",
      description:
        "Enjoy unlimited deliveries on all eligible orders without worrying about extra charges.",
    },
    {
      title: "Priority Slots",
      description:
        "Get early access to delivery slots, so you can shop when it’s most convenient for you.",
    },
    {
      title: "Exclusive Discounts",
      description:
        "Access special deals and discounts only available to Smart Pass subscribers.",
    },
    {
      title: "Early Product Access",
      description:
        "Be the first to try new products and seasonal collections before they go public.",
    },
    {
      title: "Flexible Subscription",
      description:
        "Choose a plan that fits your lifestyle and cancel or pause anytime.",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white p-6">
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 bg-linear-to-r from-purple-100 to-pink-100 
                   text-purple-700 px-4 py-2 rounded-md border border-purple-200 
                   hover:from-purple-200 hover:to-pink-200 transition-all font-semibold shadow-sm mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      {/* 🏆 Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-yellow-600 mb-2">
          Benefits of Smart Pass
        </h1>
        <p className="text-gray-500 text-sm">
          Discover why millions of customers love our Smart Pass subscription.
        </p>
      </div>

      {/* ✅ Benefits Cards */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
        {benefits.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-700">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
