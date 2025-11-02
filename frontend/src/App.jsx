import { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [categories, setCategories] = useState([]);
  const [types, setTypes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [items, setItems] = useState([]);

  // Load categories and types on startup
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/categories")
      .then(res => setCategories(res.data.categories))
      .catch(err => console.error("Error loading categories:", err));

    axios.get("http://127.0.0.1:8000/api/types")
      .then(res => setTypes(res.data.types))
      .catch(err => console.error("Error loading types:", err));
  }, []);

  // Fetch items by category
  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    setSelectedType("");
    axios.get(`http://127.0.0.1:8000/api/categories/${encodeURIComponent(cat)}`)
      .then(res => setItems(res.data.items))
      .catch(err => console.error("Error loading category items:", err));
  };

  // Fetch items by type
  const handleTypeClick = (typ) => {
    setSelectedType(typ);
    setSelectedCategory("");
    axios.get(`http://127.0.0.1:8000/api/types/${encodeURIComponent(typ)}`)
      .then(res => setItems(res.data.items))
      .catch(err => console.error("Error loading type items:", err));
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6">
      <h1 className="text-4xl font-extrabold text-center text-indigo-400 mb-2">
        HDV Tracker
      </h1>

      {/* TYPE BUTTONS */}
      <div className="flex justify-center gap-4 mb-8">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => handleTypeClick(t)}
            className={`px-5 py-2 rounded-lg transition text-sm font-medium ${
              selectedType === t
                ? "bg-indigo-600 text-white"
                : "bg-gray-800 hover:bg-gray-700 text-gray-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="flex gap-6">
        {/* SIDEBAR - CATEGORIES */}
        <div className="w-64 bg-gray-900 rounded-2xl p-4 shadow-lg">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">HDV</h2>
          <div className="flex flex-col gap-2 overflow-y-auto max-h-[70vh] pr-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`text-left px-3 py-2 rounded-lg text-sm transition-all ${
                  selectedCategory === cat
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-800 hover:bg-gray-700 text-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* MAIN PANEL */}
        <div className="flex-1 bg-gray-900 rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-indigo-400 mb-4">
            {selectedType
              ? `${selectedType}`
              : selectedCategory
              ? `${selectedCategory}`
              : "Select a type or category"}
          </h2>

          <div className="flex flex-wrap gap-3">
            {items && items.length > 0 ? (
              items.map((item) => (
                <div
                  key={item}
                  className="bg-gray-800 px-3 py-2 rounded-lg text-sm text-gray-200 hover:bg-gray-700 cursor-pointer transition"
                >
                  {item}
                </div>
              ))
            ) : (
              <p className="text-gray-500">No items found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

