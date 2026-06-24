import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

interface CostBreakdownCardProps {
  bidPriceYen: number;
  bidPricePKR: number;
  customsDuty: number;
  yenRate: number;
  setYenRate: (rate: number) => void;
  freight: number;
  delivery: number;
  totalCost: number;
}

export function CostBreakdownCard({
  bidPriceYen,
  bidPricePKR,
  customsDuty,
  yenRate,
  setYenRate,
  freight,
  delivery,
  totalCost,
}: CostBreakdownCardProps) {
  const [isEditing, setIsEditing] = useState(false);

  const formatCurrency = (amount: number, currency: string = 'PKR') => {
    return `${currency} ${amount.toLocaleString('en-PK', { maximumFractionDigits: 0 })}`;
  };

  const costItems = [
    { label: 'Bid Price', value: bidPricePKR, subtext: `¥${bidPriceYen.toLocaleString()}` },
    { label: 'Customs Duty', value: customsDuty, subtext: '50% of bid price' },
    { label: 'Freight Charges', value: freight, subtext: 'Port to Pakistan' },
    { label: 'Inland Delivery', value: delivery, subtext: 'Port to location' },
  ];

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      {/* Conversion Rate Card */}
      <motion.div
        className="p-6 rounded-2xl bg-[#1B1B1B] border border-[#2C2C2C] backdrop-blur-xl relative overflow-hidden group"
        whileHover={{ borderColor: "rgba(212, 175, 55, 0.3)" }}
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[#8A8A8A] text-sm tracking-wider">CONVERSION RATE</span>
            </div>
            <motion.button
              onClick={() => setIsEditing(!isEditing)}
              className="text-xs text-[#D4AF37] hover:text-[#FFD700] transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isEditing ? 'Lock' : 'Edit'}
            </motion.button>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-2xl text-white font-mono">¥1 =</span>
            {isEditing ? (
              <input
                type="number"
                value={yenRate}
                onChange={(e) => setYenRate(parseFloat(e.target.value) || 0)}
                className="bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-lg px-3 py-2 text-xl text-[#D4AF37] font-mono w-32 outline-none focus:border-[#D4AF37] transition-all"
                step="0.01"
              />
            ) : (
              <motion.span
                className="text-2xl text-[#D4AF37] font-mono"
                key={yenRate}
                initial={{ scale: 1.2, color: '#FFD700' }}
                animate={{ scale: 1, color: '#D4AF37' }}
                transition={{ duration: 0.5 }}
              >
                {yenRate.toFixed(2)}
              </motion.span>
            )}
            <span className="text-xl text-white font-mono">PKR</span>
          </div>
        </div>

        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </motion.div>

      {/* Cost Breakdown Items */}
      <motion.div
        className="p-6 rounded-2xl bg-[#1B1B1B] border border-[#2C2C2C] backdrop-blur-xl space-y-1 relative overflow-hidden"
        whileHover={{ borderColor: "rgba(212, 175, 55, 0.3)" }}
      >
        {costItems.map((item, index) => (
          <motion.div
            key={item.label}
            className="group/item"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <motion.div
              className="p-4 rounded-xl hover:bg-[#0A0A0A]/50 transition-all cursor-default relative"
              whileHover={{ x: 5 }}
            >
              {/* Hover Glow Line */}
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#D4AF37]/0 to-transparent group-hover/item:via-[#D4AF37]/50 transition-all duration-300" />

              <div className="flex justify-between items-start mb-1">
                <span className="text-[#8A8A8A] text-sm">{item.label}</span>
                <span className="text-white font-mono text-lg tracking-tight">
                  {formatCurrency(item.value)}
                </span>
              </div>
              <p className="text-[#5A5A5A] text-xs">{item.subtext}</p>
            </motion.div>

            {index < costItems.length - 1 && (
              <div className="h-[1px] bg-gradient-to-r from-transparent via-[#2C2C2C] to-transparent" />
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Total Cost - Hero Card */}
      <motion.div
        className="p-8 rounded-2xl bg-gradient-to-br from-[#1B1B1B] to-[#0A0A0A] border border-[#D4AF37]/40 relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        whileHover={{ borderColor: "rgba(212, 175, 55, 0.6)" }}
      >
        {/* Animated Background Glow */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              'radial-gradient(circle at 0% 0%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 100% 100%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 0% 0%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        <div className="relative z-10">
          <p className="text-[#8A8A8A] text-sm tracking-[0.3em] mb-3">TOTAL ESTIMATED COST</p>
          <motion.div
            className="flex items-baseline gap-3"
            key={totalCost}
            initial={{ scale: 1.1, filter: 'brightness(1.5)' }}
            animate={{ scale: 1, filter: 'brightness(1)' }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-5xl md:text-6xl font-mono text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] drop-shadow-[0_0_30px_rgba(212,175,55,0.5)]">
              {formatCurrency(totalCost, '')}
            </span>
            <span className="text-2xl text-[#8A8A8A] font-mono">PKR</span>
          </motion.div>
        </div>

        {/* Corner Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-bl-full" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#D4AF37]/10 to-transparent rounded-tr-full" />
      </motion.div>
    </motion.div>
  );
}
