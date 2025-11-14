import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useCart } from "../components/CartContext";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="p-6 min-h-screen bg-linear-to-b from-gray-50 to-white">
      {/* 🔙 Back Button */}
    <button
  onClick={() => navigate(-1)}
  className="flex items-center gap-2 bg-linear-to-r from-purple-100 to-pink-100 text-purple-700 px-4 py-2 rounded-md 
             border border-purple-200 hover:from-purple-200 hover:to-pink-200 transition-all font-semibold shadow-sm"
>
  <ArrowLeft className="w-5 h-5" />
  Back
</button>


      <h1 className="text-3xl font-extrabold text-yellow-600 text-center mb-6">
        Your Shopping Cart 🛒
      </h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-white rounded-xl shadow p-4 hover:shadow-lg transition"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {item.name}
                    </h3>
                    <p className="text-yellow-600 font-medium">${item.price}</p>
                    <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 font-medium hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="text-right mt-6">
            <p className="text-xl font-semibold text-gray-700">
              Total: <span className="text-yellow-600">${total.toFixed(2)}</span>
            </p>
            <button
              onClick={clearCart}
              className="mt-3 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
