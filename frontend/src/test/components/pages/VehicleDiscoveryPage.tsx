import { useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { DiscoveryHeader } from "../discovery/DiscoveryHeader";
import { CategoryTabs } from "../discovery/CategoryTabs";
import { LuxuryFilterSidebar } from "../discovery/LuxuryFilterSidebar";
import { VehicleGrid } from "../discovery/VehicleGrid";
import { Button } from "../ui/button";

interface VehicleDiscoveryPageProps {
  onNavigate: (page: string) => void;
}

export function VehicleDiscoveryPage({ onNavigate }: VehicleDiscoveryPageProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Header */}
      <DiscoveryHeader onNavigate={onNavigate} />

      {/* Category Tabs */}
      <div className="pt-20">
        <CategoryTabs
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      {/* Main Content */}
      <div className="relative container mx-auto px-6 py-12 mt-4">
        <div className="flex gap-8">
          {/* Filter Sidebar - Desktop */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-40">
              <LuxuryFilterSidebar isOpen={true} onClose={() => {}} />
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {/* Mobile Filter Button */}
            <div className="lg:hidden mb-6">
              <Button
                onClick={() => setFilterOpen(true)}
                className="bg-white/5 backdrop-blur-sm border border-white/10 text-[#E0E0E0] hover:bg-white/10 rounded-lg h-12 px-6"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>

            {/* Vehicle Grid */}
            <VehicleGrid onNavigate={onNavigate} />
          </div>
        </div>
      </div>

      {/* Mobile Filter Sidebar */}
      <LuxuryFilterSidebar
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
      />

      {/* Decorative Elements */}
      <motion.div
        animate={{
          opacity: [0.05, 0.1, 0.05],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          opacity: [0.05, 0.1, 0.05],
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gray-700/10 rounded-full blur-3xl pointer-events-none"
      />
    </div>
  );
}