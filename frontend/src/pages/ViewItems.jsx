import { useState } from "react";
import Navbar from "../components/Navbar";

export default function ViewItems() {
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [filteredItems, setFilteredItems] = useState([]);
  const [searched, setSearched] = useState(false);

const items = JSON.parse(localStorage.getItem("items")) || [];

  const handleSearch = () => {
    const result = items.filter(
      (item) =>
        (!location || item.location === location) &&
        (!category || item.category === category),
    );

    setFilteredItems(result);
    setSearched(true);
  };
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-10">
        
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          🔍 Search Lost Items
        </h1>

        
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
          <select
            className="px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => {
              setLocation(e.target.value);
              setSearched(false);
              setFilteredItems([]);
            }}
          >
            <option value="">All Locations</option>
            <option>Library</option>
            <option>Cafeteria</option>
          </select>

          <select
            className="px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => {
              setCategory(e.target.value);
              setSearched(false);
              setFilteredItems([]);
            }}
          >
            <option value="">All Categories</option>
            <option>ID Card</option>
            <option>Accessories</option>
          </select>
        </div>

        {/* 🔥 Search Button */}
        <div className="flex justify-center mb-10">
          <button
            onClick={handleSearch}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition"
          >
            Search
          </button>
        </div>

        {/* 🔥 Items Section */}
        {searched ? (
          filteredItems.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredItems.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
                >
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    {item.name}
                  </h2>

                  <p className="text-gray-500 text-sm">
                    📍 Location:{" "}
                    <span className="font-medium">{item.location}</span>
                  </p>

                  <p className="text-gray-500 text-sm mb-4">
                    🏷 Category:{" "}
                    <span className="font-medium">{item.category}</span>
                  </p>

                  <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition">
                    Claim Item
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 mt-10">❌ No items found</p>
          )
        ) : (
          <p className="text-center text-gray-400 mt-10">
            🔍 Select filters and click search
          </p>
        )}
      </div>
    </div>
  );
}
