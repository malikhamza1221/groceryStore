import React, { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function HelpCenter() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  // Dummy FAQ data
  const faqData = [
    {
      id: 1,
      category: "Account",
      question: "How do I create an account?",
      answer: "To create an account, click on the Register button on the homepage and fill in your details.",
    },
    {
      id: 2,
      category: "Account",
      question: "I forgot my password, what should I do?",
      answer: "Click on the 'Forgot Password' link on the login page to reset your password.",
    },
    {
      id: 3,
      category: "Delivery",
      question: "How long does delivery take?",
      answer: "Delivery usually takes 2-4 business days depending on your location.",
    },
    {
      id: 4,
      category: "Delivery",
      question: "Can I track my order?",
      answer: "Yes, you can track your order from your account dashboard under 'My Orders'.",
    },
    {
      id: 5,
      category: "Payments",
      question: "What payment methods do you accept?",
      answer: "We accept credit/debit cards, PayPal, and some local payment options.",
    },
    {
      id: 6,
      category: "Returns",
      question: "How do I return a product?",
      answer: "Go to 'My Orders', select the order, and click 'Request Return'. Follow the instructions.",
    },
  ];

  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Filter based on search query
  const filteredFaqs = faqData.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 bg-linear-to-r from-purple-100 to-pink-100 
                   text-purple-700 px-4 py-2 rounded-md border border-purple-200 
                   hover:from-purple-200 hover:to-pink-200 transition-all font-semibold shadow-sm mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-yellow-600 mb-2">
          Help Center
        </h1>
        <p className="text-gray-500 text-lg">
          Find answers to your questions quickly
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-8 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search for help topics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
        />
      </div>

      {/* FAQ Sections */}
      <div className="max-w-4xl mx-auto space-y-4">
        {filteredFaqs.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No results found for "{searchQuery}"
          </p>
        ) : (
          filteredFaqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-white rounded-lg shadow-sm p-4 cursor-pointer transition hover:shadow-md"
              onClick={() => toggleExpand(faq.id)}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-gray-800 font-semibold">{faq.question}</h3>
                <span className="text-yellow-600 font-bold">
                  {expandedId === faq.id ? "-" : "+"}
                </span>
              </div>
              {expandedId === faq.id && (
                <p className="mt-2 text-gray-600">{faq.answer}</p>
              )}
            </div>
          ))
        )}
      </div>

      {/* Contact Support */}
      <div className="max-w-4xl mx-auto mt-12 p-6 bg-yellow-50 rounded-lg shadow-sm text-center">
        <h2 className="text-2xl font-bold text-yellow-600 mb-4">
          Need More Help?
        </h2>
        <p className="text-gray-700 mb-4">
          If you can't find what you're looking for, contact our support team.
        </p>
        <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold py-2 px-6 rounded-lg transition">
          Contact Support
        </button>
      </div>
    </div>
  );
}
