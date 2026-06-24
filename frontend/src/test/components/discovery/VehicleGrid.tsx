import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpDown, Grid3x3, List } from "lucide-react";
import { LuxuryVehicleCard } from "./LuxuryVehicleCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface Vehicle {
  id: string;
  stockNumber: string;
  maker: string;
  model: string;
  year: number;
  image: string;
  highestBid: number;
  status: "available" | "pre-arrival" | "sold";
  isFeatured?: boolean;
}

const mockVehicles: Vehicle[] = [
  {
    id: "1",
    stockNumber: "KA-2024-001",
    maker: "Nissan",
    model: "GT-R R35",
    year: 2022,
    image: "https://images.unsplash.com/photo-1742056024244-02a093dae0b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXJ8ZW58MXx8fHwxNzYxNzc3Mzc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    highestBid: 85000,
    status: "available",
    isFeatured: true,
  },
  {
    id: "2",
    stockNumber: "KA-2024-002",
    maker: "Toyota",
    model: "Supra A90",
    year: 2023,
    image: "https://images.unsplash.com/photo-1664501252545-7707d78faca9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHNwb3J0cyUyMGNhcnxlbnwxfHx8fDE3NjE4NDY3ODV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    highestBid: 62000,
    status: "available",
  },
  {
    id: "3",
    stockNumber: "KA-2024-003",
    maker: "Honda",
    model: "NSX Type S",
    year: 2022,
    image: "https://images.unsplash.com/photo-1707407772603-274cc5cf18f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzZWRhbiUyMGNhcnxlbnwxfHx8fDE3NjE4MzMxNTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    highestBid: 145000,
    status: "pre-arrival",
    isFeatured: true,
  },
  {
    id: "4",
    stockNumber: "KA-2024-004",
    maker: "Mazda",
    model: "RX-7 FD",
    year: 2024,
    image: "https://images.unsplash.com/photo-1759295199383-55757352e1fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmb3JtYW5jZSUyMGNhciUyMGZyb250fGVufDF8fHx8MTc2MTg0NTM2OXww&ixlib=rb-4.1.0&q=80&w=1080",
    highestBid: 48000,
    status: "available",
  },
  {
    id: "5",
    stockNumber: "KA-2024-005",
    maker: "Subaru",
    model: "WRX STI",
    year: 2023,
    image: "https://images.unsplash.com/photo-1593219535889-7873a100874a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleG90aWMlMjBzdXBlcmNhcnxlbnwxfHx8fDE3NjE3NzA4OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    highestBid: 52000,
    status: "available",
  },
  {
    id: "6",
    stockNumber: "KA-2024-006",
    maker: "Kawasaki",
    model: "Ninja H2",
    year: 2024,
    image: "https://images.unsplash.com/photo-1609142297440-7ab128d4a5c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBtb3RvcmN5Y2xlfGVufDF8fHx8MTc2MTg0Njc4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    highestBid: 32000,
    status: "available",
  },
];

interface VehicleGridProps {
  onNavigate: (page: string) => void;
}

export function VehicleGrid({ onNavigate }: VehicleGridProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("latest");

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[#E0E0E0] text-2xl tracking-wide mb-2">
            Featured Vehicles
          </h2>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-0.5 bg-gradient-to-r from-red-600 to-transparent"
          />
        </div>

        <div className="flex items-center gap-4">
          {/* Sort Dropdown */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px] bg-white/5 border-white/10 text-black rounded-lg hover:bg-white/10 transition-colors">
              <ArrowUpDown className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-black/95 backdrop-blur-xl border-white/20 text-black">
              <SelectItem value="latest">Latest</SelectItem>
              <SelectItem value="year">Year</SelectItem>
              <SelectItem value="bid-high">Highest Bid</SelectItem>
              <SelectItem value="bid-low">Lowest Bid</SelectItem>
            </SelectContent>
          </Select>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded transition-all ${
                viewMode === "grid"
                  ? "bg-red-600/20 text-red-500"
                  : "text-gray-500 hover:text-gray-400"
              }`}
            >
              <Grid3x3 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded transition-all ${
                viewMode === "list"
                  ? "bg-red-600/20 text-red-500"
                  : "text-gray-500 hover:text-gray-400"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Vehicle Grid */}
      <div className={`grid gap-6 ${
        viewMode === "grid" 
          ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
          : "grid-cols-1"
      }`}>
        {mockVehicles.map((vehicle, index) => (
          <motion.div
            key={vehicle.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <LuxuryVehicleCard vehicle={vehicle} viewMode={viewMode} onNavigate={onNavigate} />
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-12">
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((page) => (
            <motion.button
              key={page}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`w-10 h-10 rounded-lg transition-all ${
                page === 1
                  ? "bg-red-600 text-white shadow-lg shadow-red-600/50"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-[#E0E0E0] border border-white/10"
              }`}
            >
              {page}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
