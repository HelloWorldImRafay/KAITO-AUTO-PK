"use client";

import { motion } from "framer-motion";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1629320029146-72ec6e79c7ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBqYXBhbmVzZSUyMHNwb3J0cyUyMGNhciUyMGdhcmFnZXxlbnwxfHx8fDE3NjE3NjM3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Luxury Japanese Sports Car"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 flex items-center gap-4 justify-center"
        >
          <div className="flex flex-col items-center text-white text-2xl font-bold tracking-widest">
            <span>K</span>
            <span>A</span>
          </div>
          <div className="h-16 w-px bg-gray-400"></div>
          <span className="text-white text-3xl font-semibold tracking-wider">
            KAITO AUTO PK
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white mb-4 text-5xl md:text-7xl tracking-wide font-extrabold"
        >
          Discover. Bid. Drive.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-gray-300 mb-12 text-lg md:text-xl max-w-2xl"
        >
          Explore our collection of Japanese imports and find your next dream car.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button
            onClick={() => (window.location.href = "/signup")}
            className="bg-red-600 hover:bg-red-700 text-black px-8 py-6 rounded-md shadow-lg hover:shadow-[0_0_20px_rgba(229,9,20,0.5)] transition-all duration-300 flex items-center justify-center gap-2"
          >
            Get Started
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>

          <Button
            onClick={() => (window.location.href = "/cost-estimator")}
            variant="outline"
            className="border-2 border-gray-300 bg-transparent text-black px-8 py-6 rounded-md hover:bg-white hover:text-black hover:shadow-lg transition-all duration-300"
          >
            Estimate Cost
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1 h-2 bg-white rounded-full"></motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
