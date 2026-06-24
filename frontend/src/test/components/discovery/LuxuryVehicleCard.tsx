import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Gavel, Star } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { BidModal } from "./BidModal";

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

interface LuxuryVehicleCardProps {
  vehicle: Vehicle;
  viewMode: "grid" | "list";
  onNavigate: (page: string) => void;
}

export function LuxuryVehicleCard({ vehicle, viewMode, onNavigate }: LuxuryVehicleCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [bidModalOpen, setBidModalOpen] = useState(false);

  const statusColors = {
    available: "from-green-600/80 to-green-700/80",
    "pre-arrival": "from-blue-600/80 to-blue-700/80",
    sold: "from-gray-600/80 to-gray-700/80",
  };

  const statusLabels = {
    available: "Available",
    "pre-arrival": "Pre-Arrival",
    sold: "Sold",
  };

  return (
    <>
      <motion.div
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ y: -8 }}
        className={`group relative bg-[#0D0D0D]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden transition-all duration-300 ${
          isHovered ? "shadow-2xl shadow-black/50 border-white/20" : ""
        } ${viewMode === "list" ? "flex flex-row" : "flex flex-col"}`}
      >
        {/* Featured Badge */}
        {vehicle.isFeatured && (
          <div className="absolute top-4 left-4 z-10">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="flex items-center gap-1 bg-gradient-to-r from-[#CFAE60]/90 to-[#B8952F]/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-[#CFAE60]/30"
            >
              <Star className="h-3 w-3 text-white fill-white" />
              <span className="text-xs text-white tracking-wide">FEATURED</span>
            </motion.div>
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute top-4 right-4 z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1 }}
            className={`bg-gradient-to-r ${statusColors[vehicle.status]} backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20`}
          >
            <span className="text-xs text-white tracking-wide uppercase">
              {statusLabels[vehicle.status]}
            </span>
          </motion.div>
        </div>

        {/* Image Section */}
        <div className={`relative overflow-hidden ${
          viewMode === "list" ? "w-1/3" : "w-full h-64"
        }`}>
          <motion.div
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.6 }}
            className="w-full h-full"
          >
            <ImageWithFallback
              src={vehicle.image}
              alt={`${vehicle.maker} ${vehicle.model}`}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Quick Actions Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center gap-3"
          >
            <Button
              size="sm"
              variant="ghost"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm rounded-lg"
            >
              <Eye className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>

        {/* Content Section */}
        <div className={`p-6 flex flex-col ${viewMode === "list" ? "w-2/3" : "flex-1"}`}>
          {/* Stock Number */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs tracking-widest text-gray-500 uppercase font-mono">
              {vehicle.stockNumber}
            </span>
          </div>

          {/* Vehicle Info */}
          <div className="mb-4">
            <h3 className="text-[#E0E0E0] text-xl mb-1 group-hover:text-white transition-colors">
              {vehicle.maker} {vehicle.model}
            </h3>
            <p className="text-gray-400 text-sm">{vehicle.year}</p>
          </div>

          {/* Bid Info */}
          <div className="mb-6">
            <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">Highest Bid</p>
            <motion.p
              animate={{ scale: isHovered ? 1.05 : 1 }}
              className="text-2xl text-red-500 font-mono"
            >
              ${vehicle.highestBid.toLocaleString()}
            </motion.p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-auto">
            <Button
              onClick={() => setBidModalOpen(true)}
              className="flex-1 bg-red-600 hover:bg-red-700 text-black rounded-lg h-11 shadow-lg hover:shadow-xl hover:shadow-red-600/50 transition-all group"
            >
              <Gavel className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform" />
              Place Bid
            </Button>
            <Button
              onClick={() => window.location.href = '/vehicle-detail'}
              variant="outline"
              className="flex-1 border-white/20 text-black hover:bg-white/10 hover:border-red-600/30 rounded-lg h-11 transition-all"
            >
              View Detail
            </Button>
          </div>
        </div>

        {/* Luxury Bottom Border Accent */}
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: isHovered ? "100%" : "0%" }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-transparent via-red-600 to-transparent"
        />
      </motion.div>

      {/* Bid Modal */}
      <BidModal
        vehicle={vehicle}
        isOpen={bidModalOpen}
        onClose={() => setBidModalOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  );
}
