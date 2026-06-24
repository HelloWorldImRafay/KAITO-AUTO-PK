import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export function SignupHero() {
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
          Automate Smarter.
          <br />
          Work Faster.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-300 text-lg max-w-md mx-auto"
        >
          Join thousands of teams using AI-powered automation to boost productivity and efficiency.
        </motion.p>
      </motion.div>

      {/* Feature Highlights */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="space-y-4 w-full max-w-md"
      >
        {[
          "AI-Powered Workflow Automation",
          "Real-time Analytics & Insights",
          "Seamless Team Collaboration"
        ].map((feature, index) => (
          <motion.div
            key={feature}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
            className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-gray-200">{feature}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Animated Circuit Decoration */}
      <motion.div
        className="absolute bottom-10 left-10 w-20 h-20"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="w-full h-full border-2 border-cyan-500/30 rounded-lg"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border-2 border-purple-500/30 rounded-lg"></div>
      </motion.div>
    </div>
  );
}
