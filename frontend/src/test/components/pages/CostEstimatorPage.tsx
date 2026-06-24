import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Download } from 'lucide-react';
import { VehicleSummaryCard } from '../estimator/VehicleSummaryCard';
import { CostBreakdownCard } from '../estimator/CostBreakdownCard';
import { BankDetailsCard } from '../estimator/BankDetailsCard';

interface CostEstimatorPageProps {
  onNavigate: (page: string) => void;
}

export function CostEstimatorPage({ onNavigate }: CostEstimatorPageProps) {
  const [yenRate, setYenRate] = useState(2.85);

  // Sample vehicle data
  const vehicleData = {
    stockNumber: "JPN-2024-7845",
    name: "Toyota Crown",
    year: 2023,
    mileage: "12,450 km",
    fuel: "Hybrid",
    image: "https://images.unsplash.com/photo-1609156074837-b16a6f1375cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3lvdGElMjBjcm93biUyMGx1eHVyeSUyMHNlZGFufGVufDF8fHx8MTc2MTg1NjEyM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    status: "Successful Bidder"
  };

  // Cost breakdown data
  const bidPriceYen = 2500000;
  const portCharges = 150000;
  const inlandDelivery = 85000;

  const bidPricePKR = bidPriceYen * yenRate;
  const customsDuty = bidPricePKR * 0.50; // 50% duty
  const freight = portCharges * yenRate;
  const delivery = inlandDelivery;
  const totalCost = bidPricePKR + customsDuty + freight + delivery;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Top Navbar */}
      <nav className="border-b border-[#2C2C2C] bg-black/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.button
            onClick={() => onNavigate('home')}
            className="tracking-[0.3em] text-[#D4AF37] cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            KAITO AUTO PK
          </motion.button>

          {/* Center Search */}
          <div className="hidden md:flex items-center gap-2 bg-[#1B1B1B] border border-[#2C2C2C] rounded-full px-4 py-2 w-80">
            <Search className="w-4 h-4 text-[#8A8A8A]" />
            <input
              type="text"
              placeholder="Search vehicles..."
              className="bg-transparent border-none outline-none text-sm text-white placeholder-[#8A8A8A] w-full"
            />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <motion.button
              onClick={() => onNavigate('login')}
              className="px-4 py-2 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] text-sm hover:bg-[#D4AF37]/10 transition-all"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(212, 175, 55, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              Login
            </motion.button>
            <motion.button
              className="px-4 py-2 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] text-sm hover:bg-[#D4AF37]/10 transition-all"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(212, 175, 55, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              Membership
            </motion.button>
            <motion.button
              className="px-4 py-2 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] text-sm hover:bg-[#D4AF37]/10 transition-all"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(212, 175, 55, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              EN
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Header Section */}
      <motion.div
        className="max-w-[1600px] mx-auto px-6 pt-12 pb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="tracking-[0.4em] text-[#D4AF37] text-2xl md:text-3xl mb-2">
          COST ESTIMATOR
        </h1>
        <p className="text-[#8A8A8A] text-sm">
          Calculate total import cost with duty and freight breakdown
        </p>
      </motion.div>

      {/* Main Content - Two Panel Layout */}
      <div className="max-w-[1600px] mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Vehicle Summary */}
          <VehicleSummaryCard vehicle={vehicleData} />

          {/* Right Panel - Cost Breakdown */}
          <CostBreakdownCard
            bidPriceYen={bidPriceYen}
            bidPricePKR={bidPricePKR}
            customsDuty={customsDuty}
            yenRate={yenRate}
            setYenRate={setYenRate}
            freight={freight}
            delivery={delivery}
            totalCost={totalCost}
          />
        </div>

        {/* Bank Details Section */}
        <BankDetailsCard />

        {/* Disclaimer & Download */}
        <div className="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[#5A5A5A] text-xs max-w-2xl">
            Please note that duty charges and yen rate are estimated for cost approximation only. 
            Actual charges may vary based on customs assessment and current exchange rates.
          </p>

          <motion.button
            className="flex items-center gap-2 px-6 py-3 bg-black border border-[#D4AF37]/30 rounded-lg text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(212, 175, 55, 0.2)" }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-4 h-4" />
            <span className="text-sm">Download PDF</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default CostEstimatorPage;
