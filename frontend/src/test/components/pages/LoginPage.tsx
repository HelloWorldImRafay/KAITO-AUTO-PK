import { AnimatedBackground } from "../signup/AnimatedBackground";
import { LoginHero } from "../login/LoginHero";

import { LoginForm } from "../login/loginForm";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  return (
    <div className="min-h-screen relative overflow-hidden">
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
        <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Home</span>
      </motion.button>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen grid lg:grid-cols-2 min-w-screen ">
        {/* Left Side - Hero Section */}
        <div className="hidden lg:block">
          <LoginHero />
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center">
          <LoginForm onNavigate={onNavigate} />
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
