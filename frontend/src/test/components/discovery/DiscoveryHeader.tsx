import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, User, CreditCard, Globe, Menu, X } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

interface DiscoveryHeaderProps {
  onNavigate: (page: string) => void;
}

export function DiscoveryHeader({ onNavigate }: DiscoveryHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0D0D0D]/95 backdrop-blur-xl shadow-2xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            onClick={() => onNavigate("home")}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="flex flex-col items-center text-[#E0E0E0]">
              <span className="tracking-widest text-lg">K</span>
              <span className="tracking-widest text-lg">A</span>
            </div>
            <div className="h-12 w-px bg-gradient-to-b from-transparent via-[#E0E0E0] to-transparent"></div>
            <div className="flex flex-col">
              <span className="tracking-wider text-[#E0E0E0] text-xl">KAITO AUTO PK</span>
              <span className="text-xs tracking-widest text-gray-400">PREMIUM IMPORTS</span>
            </div>
          </motion.div>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-xl mx-4">
            <div className="relative w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-red-500 transition-colors" />
              <Input
                type="text"
                placeholder="Search by model, maker, or stock number..."
                className="w-full h-12 pl-12 pr-4 bg-white/5 border-white/10 text-[#E0E0E0] placeholder:text-gray-500 rounded-full focus:bg-white/10 focus:border-red-600/50 focus:ring-2 focus:ring-red-600/20 transition-all"
              />
            </div>
          </div>

          {/* Right Actions - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              onClick={() => window.location.href = '/login'}
              variant="ghost"
              className="text-black hover:text-white hover:bg-white/10 rounded-full px-6 h-10 transition-all group"
            >
              <User className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform text-black" />
              Login
            </Button>
            <Button
              onClick={() => onNavigate("membership")}
              className="bg-red-600 hover:bg-red-700 text-black rounded-full px-6 h-10 shadow-lg hover:shadow-xl hover:shadow-red-600/50 transition-all"
            >
              <CreditCard className="h-4 w-4 mr-2" />
              Membership
            </Button>
            <Button
              variant="ghost"
              className="text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded-full w-10 h-10 p-0 transition-all"
            >
              <Globe className="h-4 w-4" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-[#E0E0E0] hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Search Bar - Mobile */}
        <div className="lg:hidden mt-4">
          <div className="relative w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search vehicles..."
              className="w-full h-12 pl-12 pr-4 bg-white/5 border-white/10 text-[#E0E0E0] placeholder:text-gray-500 rounded-full focus:bg-white/10 focus:border-[#007AFF]/50 transition-all"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden mt-4 pb-4 space-y-2"
          >
            <Button
              onClick={() => onNavigate("login")}
              variant="ghost"
              className="w-full justify-start text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded-lg"
            >
              <User className="h-4 w-4 mr-2" />
              Login
            </Button>
            <Button
              onClick={() => onNavigate("membership")}
              variant="ghost"
              className="w-full justify-start text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded-lg"
            >
              <CreditCard className="h-4 w-4 mr-2" />
              Membership
            </Button>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
