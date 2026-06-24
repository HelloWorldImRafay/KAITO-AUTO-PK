import React from 'react';
import { motion } from 'framer-motion';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface VehicleSummaryCardProps {
  vehicle: {
    stockNumber: string;
    name: string;
    year: number;
    mileage: string;
    fuel: string;
    image: string;
    status: string;
  };
}

export function VehicleSummaryCard({ vehicle }: VehicleSummaryCardProps) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      {/* Vehicle Image Container */}
      <div className="relative rounded-2xl overflow-hidden mb-6 group">
        <div className="aspect-[16/10] relative">
          <ImageWithFallback
            src={vehicle.image}
            alt={vehicle.name}
            className="w-full h-full object-cover"
          />
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          
          {/* Hover Glow Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/0 to-[#D4AF37]/0 group-hover:from-[#D4AF37]/10 group-hover:to-transparent transition-all duration-700"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          />
        </div>

        {/* Status Badge */}
        <motion.div
          className="absolute top-4 left-4 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-[#D4AF37]/30"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <span className="text-[#D4AF37] text-xs tracking-wider">
            ✓ {vehicle.status}
          </span>
        </motion.div>
      </div>

      {/* Vehicle Info Card */}
      <motion.div
        className="relative p-6 rounded-2xl bg-[#1B1B1B] border border-[#2C2C2C] backdrop-blur-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        whileHover={{ borderColor: "rgba(212, 175, 55, 0.3)" }}
      >
        {/* Frosted Glass Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent rounded-2xl pointer-events-none" />

        {/* Stock Number */}
        <div className="mb-4 pb-4 border-b border-[#2C2C2C]">
          <p className="text-[#8A8A8A] text-xs tracking-widest mb-1">STOCK NUMBER</p>
          <p className="font-mono text-white tracking-wider">{vehicle.stockNumber}</p>
        </div>

        {/* Vehicle Details Grid */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-[#8A8A8A] text-sm">Vehicle</span>
            <span className="text-white">{vehicle.name}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#8A8A8A] text-sm">Year</span>
            <span className="text-white font-mono">{vehicle.year}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#8A8A8A] text-sm">Mileage</span>
            <span className="text-white font-mono">{vehicle.mileage}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#8A8A8A] text-sm">Fuel Type</span>
            <span className="px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#2C2C2C] text-[#8A8A8A] text-xs">
              {vehicle.fuel}
            </span>
          </div>
        </div>

        {/* Metallic Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-transparent rounded-2xl pointer-events-none"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
      </motion.div>
    </motion.div>
  );
}
