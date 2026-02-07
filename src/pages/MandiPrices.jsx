import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Minus,
  Filter,
} from "lucide-react";

const MandiPrices = () => {
  const navigate = useNavigate();
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // --- INTEGRATION ZONE FOR BACKEND MEMBER ---
    // const fetchPrices = async () => {
    //   const res = await fetch('http://localhost:5000/api/prices');
    //   const data = await res.json();
    //   setPrices(data);
    // }

    // --- MOCK DATA ---
    setTimeout(() => {
      setPrices([
        {
          id: 1,
          crop: "Wheat (Kanak)",
          market: "Patiala",
          price: "₹2,275",
          trend: "up",
        },
        {
          id: 2,
          crop: "Rice (Basmati)",
          market: "Rajpura",
          price: "₹3,100",
          trend: "down",
        },
        {
          id: 3,
          crop: "Maize",
          market: "Nabha",
          price: "₹1,950",
          trend: "stable",
        },
        {
          id: 4,
          crop: "Cotton",
          market: "Bathinda",
          price: "₹6,400",
          trend: "up",
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-4 sticky top-0 z-10">
        <button
          onClick={() => navigate("/dashboard")}
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <ArrowLeft className="text-gray-600" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">
          Mandi Prices / मंडी भाव
        </h1>
      </div>

      <div className="flex-1 p-4 max-w-4xl mx-auto w-full">
        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button className="flex items-center gap-2 bg-kisan-green text-white px-4 py-2 rounded-full font-bold whitespace-nowrap">
            <Filter size={16} /> All Crops
          </button>
          <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-full font-medium whitespace-nowrap">
            Wheat
          </button>
          <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-full font-medium whitespace-nowrap">
            Rice
          </button>
        </div>

        {/* Table / List */}
        {loading ? (
          <div className="text-center py-10 text-gray-400">
            Loading live rates...
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="p-4 text-sm text-gray-500 font-bold">Crop</th>
                  <th className="p-4 text-sm text-gray-500 font-bold">
                    Price/Qt
                  </th>
                  <th className="p-4 text-sm text-gray-500 font-bold text-right">
                    Trend
                  </th>
                </tr>
              </thead>
              <tbody>
                {prices.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-50 last:border-none hover:bg-gray-50 transition"
                  >
                    <td className="p-4">
                      <div className="font-bold text-gray-800">{item.crop}</div>
                      <div className="text-xs text-gray-400">{item.market}</div>
                    </td>
                    <td className="p-4 font-mono font-bold text-gray-700">
                      {item.price}
                    </td>
                    <td className="p-4 text-right">
                      {item.trend === "up" && (
                        <span className="inline-flex items-center text-green-600 bg-green-50 px-2 py-1 rounded-md text-xs font-bold">
                          <TrendingUp size={14} className="mr-1" /> +20
                        </span>
                      )}
                      {item.trend === "down" && (
                        <span className="inline-flex items-center text-red-600 bg-red-50 px-2 py-1 rounded-md text-xs font-bold">
                          <TrendingDown size={14} className="mr-1" /> -15
                        </span>
                      )}
                      {item.trend === "stable" && (
                        <span className="inline-flex items-center text-gray-400 bg-gray-50 px-2 py-1 rounded-md text-xs font-bold">
                          <Minus size={14} className="mr-1" /> 0
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MandiPrices;
