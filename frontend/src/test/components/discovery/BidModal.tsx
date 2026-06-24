import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Gavel, TrendingUp, Clock } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface Vehicle {
  id: string;
  stockNumber: string;
  maker: string;
  model: string;
  year: number;
  image: string;
  highestBid: number;
  status: string;
}

interface BidModalProps {
  vehicle: Vehicle;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string, data?: any) => void;
}

interface BidHistory {
  bidder: string;
  amount: number;
  time: string;
}

const mockBidHistory: BidHistory[] = [
  { bidder: "User#8352", amount: 85000, time: "2 mins ago" },
  { bidder: "User#6421", amount: 84500, time: "15 mins ago" },
  { bidder: "User#3298", amount: 84000, time: "1 hour ago" },
  { bidder: "User#7719", amount: 83500, time: "3 hours ago" },
  { bidder: "User#4556", amount: 83000, time: "5 hours ago" },
];

export function BidModal({ vehicle, isOpen, onClose, onNavigate }: BidModalProps) {
  const [bidAmount, setBidAmount] = useState("");
  const minBid = vehicle.highestBid + 500;

  const handlePlaceBid = () => {
    console.log("Placing bid:", bidAmount);
    // Add bid logic here
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-4xl z-50"
          >
            <div className="relative bg-black/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden h-full md:h-auto">
              {/* Red Accent Lines */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600 to-transparent" />

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-gray-400 hover:text-white transition-all"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Content */}
              <div className="grid md:grid-cols-2 gap-6 p-6 md:p-8 h-full overflow-y-auto">
                {/* Left Side - Vehicle Info */}
                <div className="space-y-6">
                  {/* Vehicle Image */}
                  <div className="relative rounded-xl overflow-hidden">
                    <ImageWithFallback
                      src={vehicle.image}
                      alt={`${vehicle.maker} ${vehicle.model}`}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>

                  {/* Vehicle Details */}
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-mono">
                      {vehicle.stockNumber}
                    </p>
                    <h2 className="text-[#E0E0E0] text-3xl mb-2">
                      {vehicle.maker} {vehicle.model}
                    </h2>
                    <p className="text-gray-400">{vehicle.year}</p>
                  </div>

                  {/* Current Bid */}
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-5 w-5 text-red-500" />
                      <p className="text-sm text-gray-400 uppercase tracking-wide">
                        Current Highest Bid
                      </p>
                    </div>
                    <motion.p
                      initial={{ scale: 1 }}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-4xl text-red-500 font-mono"
                    >
                      ${vehicle.highestBid.toLocaleString()}
                    </motion.p>
                  </div>

                  {/* Bid History */}
                  <div>
                    <h3 className="text-[#E0E0E0] mb-4 flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Bid History
                    </h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
                      {mockBidHistory.map((bid, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center justify-between p-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-xs text-white">
                              {bid.bidder.charAt(0)}
                            </div>
                            <div>
                              <p className="text-[#E0E0E0] text-sm">{bid.bidder}</p>
                              <p className="text-xs text-gray-500">{bid.time}</p>
                            </div>
                          </div>
                          <p className="text-[#E0E0E0] font-mono">
                            ${bid.amount.toLocaleString()}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side - Bid Form */}
                <div className="flex flex-col justify-between">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-[#E0E0E0] text-2xl mb-2">Place Your Bid</h3>
                      <p className="text-gray-400 text-sm">
                        Minimum bid: ${minBid.toLocaleString()}
                      </p>
                    </div>

                    {/* Bid Input */}
                    <div className="space-y-2">
                      <label className="text-sm text-gray-400 uppercase tracking-wide">
                        Your Bid Amount
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-gray-400">
                          $
                        </span>
                        <Input
                          type="number"
                          value={bidAmount}
                          onChange={(e) => setBidAmount(e.target.value)}
                          placeholder={minBid.toString()}
                          className="w-full h-16 pl-10 pr-4 bg-white/5 border-white/20 text-[#E0E0E0] text-2xl font-mono rounded-xl focus:bg-white/10 focus:border-[#007AFF]/50 focus:ring-2 focus:ring-[#007AFF]/20 transition-all"
                        />
                      </div>
                    </div>

                    {/* Quick Bid Buttons */}
                    <div>
                      <p className="text-sm text-gray-400 mb-3">Quick Bid</p>
                      <div className="grid grid-cols-3 gap-3">
                        {[500, 1000, 2500].map((increment) => (
                          <Button
                            key={increment}
                            onClick={() =>
                              setBidAmount((minBid + increment).toString())
                            }
                            variant="outline"
                            className="border-white/20 text-[#E0E0E0] hover:bg-white/10 hover:border-red-600/30 rounded-lg h-12 transition-all"
                          >
                            +${increment}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Info Box */}
                    <div className="bg-red-600/10 border border-red-600/20 rounded-xl p-4">
                      <p className="text-sm text-red-400">
                        <strong>Note:</strong> By placing a bid, you agree to our terms and
                        conditions. All bids are binding and non-refundable.
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3 pt-6 border-t border-white/10">
                    <Button
                      onClick={handlePlaceBid}
                      className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl h-14 text-lg shadow-xl hover:shadow-2xl hover:shadow-red-600/50 transition-all group"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 12 }}
                        className="mr-2"
                      >
                        <Gavel className="h-5 w-5" />
                      </motion.div>
                      Confirm Bid
                    </Button>
                    <Button
                      onClick={() => {
                        onClose();
                        onNavigate('vehicle-detail', { vehicle });
                      }}
                      variant="outline"
                      className="w-full border-white/20 text-[#E0E0E0] hover:bg-white/10 hover:border-red-600/30 rounded-xl h-12 transition-all"
                    >
                      View Full Details
                    </Button>
                    <Button
                      onClick={onClose}
                      variant="ghost"
                      className="w-full text-gray-400 hover:text-white hover:bg-white/10 rounded-xl h-12 transition-all"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
