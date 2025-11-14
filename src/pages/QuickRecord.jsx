import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Clock } from "lucide-react";

export default function QuickRecord() {
  const navigate = useNavigate();

  // 🕒 Dummy Quick Records (you can replace with context or localStorage later)
  const [records, setRecords] = useState([
    {
      id: 1,
      name: "Banana Smoothie",
      date: "2025-11-07",
      note: "Customer favorite - reorder soon",
    },
    {
      id: 2,
      name: "Whole Wheat Bread",
      date: "2025-11-06",
      note: "Low stock alert",
    },
    {
      id: 3,
      name: "Orange Juice",
      date: "2025-11-05",
      note: "New arrival - top seller",
    },
  ]);

  // ➕ Add new quick record
  const [newRecord, setNewRecord] = useState({ name: "", note: "" });

  const handleAddRecord = () => {
    if (!newRecord.name.trim() || !newRecord.note.trim()) return;

    const today = new Date().toISOString().split("T")[0];
    setRecords([
      { id: Date.now(), name: newRecord.name, date: today, note: newRecord.note },
      ...records,
    ]);
    setNewRecord({ name: "", note: "" });
  };

  // ❌ Remove single record
  const removeRecord = (id) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  // 🧹 Clear all
  const clearAll = () => {
    setRecords([]);
  };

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

      {/* 🕒 Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-yellow-600 flex justify-center items-center gap-2">
          <Clock className="text-blue-500 w-7 h-7" /> Quick Record
        </h1>
        <p className="text-gray-500">Keep track of your latest notes or items quickly.</p>
      </div>

      {/* ➕ Add Record Form */}
      <div className="max-w-xl mx-auto mb-10 bg-white border border-gray-200 rounded-xl shadow-sm p-5">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Add New Record</h2>
        <input
          type="text"
          placeholder="Item Name"
          value={newRecord.name}
          onChange={(e) => setNewRecord({ ...newRecord, name: e.target.value })}
          className="w-full mb-3 border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
        />
        <textarea
          placeholder="Add a short note..."
          value={newRecord.note}
          onChange={(e) => setNewRecord({ ...newRecord, note: e.target.value })}
          className="w-full mb-3 border border-gray-300 rounded-md px-3 py-2 h-20 resize-none focus:ring-2 focus:ring-yellow-400 outline-none"
        />
        <button
          onClick={handleAddRecord}
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold py-2 px-4 rounded-md transition w-full"
        >
          Add Record
        </button>
      </div>

      {/* 📋 Records List */}
      {records.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No records found 📄</p>
      ) : (
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {records.map((rec) => (
              <div
                key={rec.id}
                className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-4"
              >
                <h3 className="text-lg font-semibold text-gray-800">{rec.name}</h3>
                <p className="text-sm text-gray-500 mb-1">Date: {rec.date}</p>
                <p className="text-gray-700 text-sm mb-3 italic">{rec.note}</p>
                <button
                  onClick={() => removeRecord(rec.id)}
                  className="text-red-500 hover:underline text-sm font-medium"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* 🧹 Clear All */}
          <div className="text-right mt-6">
            <button
              onClick={clearAll}
              className="bg-red-500 hover:bg-red-600 text-white py-2 px-5 rounded-md font-semibold transition"
            >
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
