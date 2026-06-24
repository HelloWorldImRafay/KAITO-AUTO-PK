import { AnimatedBackground } from "../signup/AnimatedBackground";
import { SignupHero } from "../signup/SignupHero";
import { SignupForm } from "../signup/SignupForm";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion"


interface SignupPageProps {
  onNavigate: (page: string) => void;
}

export function SignupPage({ onNavigate }: SignupPageProps) {
  return (
    <div className="min-h-screen relative overflow-hidden w-[99vw]">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Back to Home Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        onClick={() => onNavigate("home")}
        className="absolute top-6 left-6 z-50 flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
      >
        <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform text-black" />
        <span onClick={() => window.location.href = "/"} className="text-black">Back to Home</span>
      </motion.button>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen grid lg:grid-cols-2">
        {/* Left Side - Hero Section */}
        <div className="hidden lg:block">
          <SignupHero />
        </div>

        {/* Right Side - Signup Form */}
        <div className="flex items-center justify-center">
          <SignupForm onNavigate={onNavigate} />
        </div>

        {/* Mobile Hero (appears above form on mobile) */}
        <div className="lg:hidden absolute top-20 left-0 right-0 p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex flex-col items-center text-white">
              <span className="tracking-widest">K</span>
              <span className="tracking-widest">A</span>
            </div>
            <div className="h-10 w-px bg-gradient-to-b from-transparent via-cyan-400 to-transparent"></div>
            <div className="flex flex-col">
              <span className="tracking-wider text-white">KAITO AUTO PK</span>
              <span className="text-cyan-400 text-xs tracking-widest">
                SMART AUTOMATION
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}