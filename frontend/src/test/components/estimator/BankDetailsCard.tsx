import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check } from 'lucide-react';

export function BankDetailsCard() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const bankDetails = [
    { label: 'Bank Name', value: 'Meezan Bank Limited' },
    { label: 'Account Title', value: 'Kaito Auto PK (Pvt) Ltd' },
    { label: 'Account Number', value: '0123-4567-8901-2345' },
    { label: 'IBAN', value: 'PK36MEZN0001230456789012' },
  ];

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <motion.div
      className="mt-12 p-8 rounded-2xl bg-[#0A0A0A] border border-[#2C2C2C] relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      {/* Grain Texture Overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='4' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="mb-6 pb-4 border-b border-[#2C2C2C]">
          <h3 className="text-[#D4AF37] tracking-[0.3em] text-sm mb-2">BANK DETAILS</h3>
          <p className="text-[#5A5A5A] text-xs">
            Transfer payment to the following account
          </p>
        </div>

        {/* Bank Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bankDetails.map((detail, index) => (
            <motion.div
              key={detail.label}
              className="group/detail relative"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <div className="p-4 rounded-xl bg-[#1B1B1B] border border-[#2C2C2C] hover:border-[#D4AF37]/30 transition-all relative overflow-hidden">
                {/* Label */}
                <p className="text-[#8A8A8A] text-xs tracking-wider mb-2">
                  {detail.label}
                </p>

                {/* Value with Copy Button */}
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-white text-sm tracking-wide">
                    {detail.value}
                  </span>

                  {/* Copy Button */}
                  <motion.button
                    onClick={() => handleCopy(detail.value, detail.label)}
                    className="flex-shrink-0 p-2 rounded-lg bg-[#0A0A0A] border border-[#2C2C2C] hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/5 transition-all"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <AnimatePresence mode="wait">
                      {copiedField === detail.label ? (
                        <motion.div
                          key="check"
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 180 }}
                        >
                          <Check className="w-4 h-4 text-[#D4AF37]" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="copy"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                        >
                          <Copy className="w-4 h-4 text-[#8A8A8A] group-hover/detail:text-[#D4AF37]" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37]/0 to-[#D4AF37]/0 group-hover/detail:via-[#D4AF37]/5 transition-all duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Important Note */}
        <motion.div
          className="mt-6 p-4 rounded-xl bg-[#1B1B1B]/50 border border-[#2C2C2C]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <p className="text-[#8A8A8A] text-xs leading-relaxed">
            <span className="text-[#D4AF37]">Important:</span> Please include your stock number in the payment reference. 
            Payment confirmation may take 24-48 hours after bank transfer.
          </p>
        </motion.div>
      </div>

      {/* Decorative Corner Accents */}
      <div className="absolute top-0 right-0 w-24 h-24">
        <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 to-transparent" />
        <div className="absolute top-0 right-0 w-px h-16 bg-gradient-to-b from-[#D4AF37]/20 to-transparent" />
        <div className="absolute top-0 right-0 w-16 h-px bg-gradient-to-l from-[#D4AF37]/20 to-transparent" />
      </div>

      <div className="absolute bottom-0 left-0 w-24 h-24">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-px h-16 bg-gradient-to-t from-[#D4AF37]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-16 h-px bg-gradient-to-r from-[#D4AF37]/20 to-transparent" />
      </div>
    </motion.div>
  );
}
