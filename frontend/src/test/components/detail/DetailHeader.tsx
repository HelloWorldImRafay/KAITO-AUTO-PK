import { Search, User, Globe, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

interface DetailHeaderProps {
  onNavigate: (page: string) => void;
}

export function DetailHeader({ onNavigate }: DetailHeaderProps) {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-[#C81D25]/20"
    >
      <div className="max-w-[1800px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3 group cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#C81D25]/20 blur-xl rounded-full" />
              <span className="relative text-2xl font-['Montserrat'] tracking-wider bg-gradient-to-r from-[#B5B5B5] via-white to-[#B5B5B5] bg-clip-text text-transparent">
                KAITO AUTO PK
              </span>
            </div>
          </motion.button>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-12">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B5B5B5] group-focus-within:text-[#C81D25] transition-colors duration-300" />
              <input
                type="text"
                placeholder="Search by stock number, model, or year..."
                className="w-full bg-[#1A1A1A] border border-[#2B2B2B] rounded-lg pl-12 pr-4 py-3 text-[#B5B5B5] placeholder:text-[#B5B5B5]/40 focus:outline-none focus:border-[#C81D25] focus:ring-2 focus:ring-[#C81D25]/20 transition-all duration-300"
              />
              <div className="absolute inset-0 rounded-lg bg-[#C81D25]/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            <motion.button
              onClick={() => onNavigate('login')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 rounded-lg border border-[#2B2B2B] text-[#B5B5B5] hover:border-[#C81D25] hover:text-white transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Login</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#C81D25]/0 via-[#C81D25]/10 to-[#C81D25]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 rounded-lg border border-[#2B2B2B] text-[#B5B5B5] hover:border-[#C81D25] hover:text-white transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Globe className="w-4 h-4" />
                <span>EN</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#C81D25]/0 via-[#C81D25]/10 to-[#C81D25]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-lg border border-[#2B2B2B] text-[#B5B5B5] hover:border-[#C81D25] hover:text-white transition-all duration-300"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Red Underline Animation */}
      <motion.div
        className="h-[2px] bg-gradient-to-r from-transparent via-[#C81D25] to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      />
    </motion.header>
  );
}
