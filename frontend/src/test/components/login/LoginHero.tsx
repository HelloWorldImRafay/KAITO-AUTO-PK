import { motion } from "framer-motion";
import { Zap, TrendingUp, Users } from "lucide-react";

export function LoginHero() {
  return (
    <div className="relative h-full flex flex-col items-center justify-center p-8 lg:p-12">
      {/* Logo and Brand */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center gap-3 mb-6"
        >
          <div className="flex flex-col items-center text-white text-2xl">
            <span className="tracking-widest">K</span>
            <span className="tracking-widest">A</span>
          </div>
          <div className="h-16 w-px bg-gradient-to-b from-transparent via-cyan-400 to-transparent"></div>
          <div className="flex flex-col">
            <span className="tracking-wider text-white text-2xl">KAITO AUTO PK</span>
            <span className="text-cyan-400 text-xs tracking-widest">SMART AUTOMATION</span>
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white text-4xl lg:text-5xl mb-4 bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent"
        >
          Drive Your Dream
          </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-300 text-lg max-w-md mx-auto"
        >
          Verified listings. Transparent deals. Hassle-free ownership.
        </motion.p>
      </motion.div>

      {/* Stats/Trust Indicators */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="grid grid-cols-3 gap-6 w-full max-w-md mb-8"
      >
        {[
          { icon: Users, label: "10K+ Users", color: "from-cyan-500 to-blue-500" },
          { icon: Zap, label: "99.9% Uptime", color: "from-purple-500 to-pink-500" },
          { icon: TrendingUp, label: "3000+ Cars", color: "from-cyan-500 to-purple-500" },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
            className="text-center"
          >
            <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center mx-auto mb-2`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <span className="text-gray-300 text-sm">{stat.label}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Feature Highlights */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="space-y-3 w-full max-w-md"
      >
        {[
          "Secure One-Click Login",
          "Personal Dashboard Access",
          "24/7 Support & Guidance"
        ].map((feature, index) => (
          <motion.div
            key={feature}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
            className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-3 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300"
          >
            <div className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></div>
            <span className="text-gray-200 text-sm">{feature}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Animated Data Flow Decoration */}
      <motion.div
        className="absolute top-10 right-10 w-16 h-16"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="w-full h-full border-2 border-cyan-500/30 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-2 border-purple-500/30 rounded-full"></div>
      </motion.div>
    </div>
  );
}
