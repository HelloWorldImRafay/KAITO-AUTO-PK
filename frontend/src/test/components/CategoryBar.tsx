import { useState } from "react";

export function CategoryBar() {
  const [activeTab, setActiveTab] = useState("ALL");
  const categories = ["ALL", "PASSENGER CARS", "BIKES", "OTHERS"];

  return (
    <div className="bg-gray-200 border-y border-gray-300 py-3 px-4 md:px-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            className={`px-8 py-2 rounded-md border transition-all ${
              activeTab === category
                ? "bg-white border-gray-400 shadow-sm"
                : "bg-gray-100 border-gray-300 hover:bg-white hover:shadow-sm"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
