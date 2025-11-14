import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Truck } from "lucide-react";

export default function DeliveryPass() {
  const navigate = useNavigate();

  // 📦 Dummy delivery pass plans
  const plans = [
    {
      id: 1,
      name: "Monthly Pass",
      price: 9.99,
      benefits: ["Unlimited deliveries", "Priority slots", "Exclusive deals"],
    },
    {
      id: 2,
      name: "Quarterly Pass",
      price: 27.99,
      benefits: ["Unlimited deliveries", "Priority slots", "Exclusive deals"],
    },
    {
      id: 3,
      name: "Annual Pass",
      price: 99.99,
      benefits: ["Unlimited deliveries", "Priority slots", "Exclusive deals", "Free gifts"],
    },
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

      {/* 🚚 Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-yellow-600 flex justify-center items-center gap-2">
          <Truck className="text-purple-500 w-7 h-7" /> Delivery Pass
        </h1>
        <p className="text-gray-500">Choose the plan that suits your shopping needs.</p>
      </div>

      {/* Plans Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-6 flex flex-col justify-between"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-2">{plan.name}</h2>
            <p className="text-yellow-600 font-semibold text-lg mb-4">£{plan.price}</p>
            <ul className="list-disc list-inside mb-4 text-gray-700 space-y-1">
              {plan.benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
            <button className="mt-auto bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-md transition">
              Subscribe
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
