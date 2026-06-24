import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Clock, Gavel, DollarSign } from 'lucide-react';

interface BidPanelProps {
  bidInfo: {
    currentBid: string;
    currentBidJPY: number;
    estimatedTotalJPY: number;
    estimatedTotalPKR: number;
    activeBidders: number;
    timeRemaining: string;
    saleStatus: string;
  };
}

export function BidPanel({ bidInfo }: BidPanelProps) {
  const [bidAmount, setBidAmount] = useState('');

  const handlePlaceBid = () => {
    // Handle bid placement
    console.log('Placing bid:', bidAmount);
  };

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-24"
    >
      <div className="relative bg-gradient-to-br from-black via-[#1A1A1A] to-black border border-[#C81D25]/30 rounded-2xl overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle at 20% 50%, #C81D25 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
            animate={{
              backgroundPosition: ['0px 0px', '30px 30px'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </div>

        <div className="relative z-10 p-8 space-y-6">
          {/* Title */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-[#C81D25]/20 border border-[#C81D25] flex items-center justify-center">
              <Gavel className="w-6 h-6 text-[#C81D25]" />
            </div>
            <h2 className="text-2xl font-['Montserrat'] text-white uppercase">
              Bid & Price Summary
            </h2>
          </div>

          {/* Current Highest Bid */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-[#C81D25]/10 to-transparent border-l-4 border-[#C81D25] rounded-lg p-6 relative overflow-hidden"
          >
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 bg-[#C81D25]/10 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />
            <div className="relative z-10">
              <p className="text-xs text-[#B5B5B5] uppercase tracking-widest mb-2 font-['Space_Grotesk']">
                Current Highest Bid
              </p>
              <p className="text-4xl font-['Montserrat'] text-white mb-1">
                {bidInfo.currentBid}
              </p>
              <p className="text-sm text-[#B5B5B5]">
                ¥{bidInfo.currentBidJPY.toLocaleString()} JPY
              </p>
            </div>
          </motion.div>

          {/* Estimated Totals */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              whileHover={{ scale: 1.05, y: -3 }}
              className="bg-[#1A1A1A] border border-[#2B2B2B] rounded-lg p-4 hover:border-[#C81D25] transition-all duration-300"
            >
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="w-4 h-4 text-[#C81D25]" />
                <p className="text-xs text-[#B5B5B5] uppercase font-['Space_Grotesk']">
                  Total JPY
                </p>
              </div>
              <p className="text-xl text-white font-['Urbanist']">
                ¥{bidInfo.estimatedTotalJPY.toLocaleString()}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -3 }}
              className="bg-[#1A1A1A] border border-[#2B2B2B] rounded-lg p-4 hover:border-[#C81D25] transition-all duration-300"
            >
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-4 h-4 text-[#C81D25]" />
                <p className="text-xs text-[#B5B5B5] uppercase font-['Space_Grotesk']">
                  Total PKR
                </p>
              </div>
              <p className="text-xl text-white font-['Urbanist']">
                ₨{bidInfo.estimatedTotalPKR.toLocaleString()}
              </p>
            </motion.div>
          </div>

          {/* Live Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#1A1A1A]/50 border border-[#2B2B2B] rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-4 h-4 text-[#C81D25]" />
                <p className="text-xs text-[#B5B5B5] uppercase font-['Space_Grotesk']">
                  Active Bidders
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <motion.div
                  className="w-2 h-2 rounded-full bg-[#C81D25]"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
                <p className="text-2xl text-white font-['Urbanist']">
                  {bidInfo.activeBidders}
                </p>
              </div>
            </div>

            <div className="bg-[#1A1A1A]/50 border border-[#2B2B2B] rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-4 h-4 text-[#C81D25]" />
                <p className="text-xs text-[#B5B5B5] uppercase font-['Space_Grotesk']">
                  Time Left
                </p>
              </div>
              <p className="text-2xl text-white font-['Urbanist']">
                {bidInfo.timeRemaining}
              </p>
            </div>
          </div>

          {/* Bid Input */}
          <div className="space-y-3">
            <label className="text-sm text-[#B5B5B5] font-['Space_Grotesk']">
              Enter Your Bid (JPY)
            </label>
            <input
              type="number"
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              placeholder="¥ 0"
              className="w-full bg-[#1A1A1A] border border-[#2B2B2B] rounded-lg px-4 py-4 text-white placeholder:text-[#B5B5B5]/40 focus:outline-none focus:border-[#C81D25] focus:ring-2 focus:ring-[#C81D25]/20 transition-all duration-300 font-['Space_Grotesk'] text-lg"
            />
          </div>

          {/* Place Bid Button */}
          <motion.button
            onClick={handlePlaceBid}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full relative py-4 rounded-xl overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#C81D25] via-[#FF3B30] to-[#C81D25] bg-[length:200%_100%] group-hover:bg-[position:100%_0] transition-all duration-500" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            />
            <span className="relative z-10 text-white font-['Urbanist'] uppercase tracking-wider flex items-center justify-center space-x-2">
              <Gavel className="w-5 h-5" />
              <span>Place a Bid</span>
            </span>
          </motion.button>

          {/* Sale Status */}
          <div className="text-center pt-4 border-t border-[#2B2B2B]">
            <p className="text-xs text-[#B5B5B5] uppercase tracking-widest mb-1 font-['Space_Grotesk']">
              Sale Status
            </p>
            <p className="text-[#C81D25] font-['Urbanist']">
              {bidInfo.saleStatus}
            </p>
          </div>
        </div>

        {/* Red Glow Edge */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C81D25] to-transparent" />
      </div>
    </motion.div>
  );
}
