import { motion } from "framer-motion";
import { Car, Bike, Grid3x3, LayoutGrid } from "lucide-react";

interface CategoryTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryTabs({ activeCategory, onCategoryChange }: CategoryTabsProps) {
  const categories = [
    { id: "all", label: "All", icon: LayoutGrid },
    { id: "passenger", label: "Passenger Cars", icon: Car },
    { id: "bikes", label: "Bikes", icon: Bike },
    { id: "others", label: "Others", icon: Grid3x3 },
  ];

  return (
    <div className="bg-[#0D0D0D]/50 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className="relative flex items-center gap-2 px-6 py-3 rounded-full transition-all whitespace-nowrap"
              >
                <Icon className={`h-4 w-4 transition-colors ${
                  isActive ? "text-red-500" : "text-gray-500"
                }`} />
                <span className={`transition-colors ${
                  isActive ? "text-[#E0E0E0]" : "text-gray-500"
                }`}>
                  {category.label}
                </span>

                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/10 backdrop-blur-sm border border-red-600/30 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                
                {/* Active underline */}
                {isActive && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute -bottom-4 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-red-600 to-transparent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
