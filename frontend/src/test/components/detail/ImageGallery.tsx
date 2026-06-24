import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface ImageGalleryProps {
  images: string[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  const handlePrevious = () => {
    setSelectedImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-6">
      {/* Main Image Viewer */}
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#1A1A1A] border border-[#2B2B2B] group">
        <AnimatePresence mode="wait">
          <motion.img
            key={selectedImage}
            src={images[selectedImage]}
            alt={`Vehicle view ${selectedImage + 1}`}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Navigation Arrows */}
        <motion.button
          onClick={handlePrevious}
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 backdrop-blur-xl border border-[#C81D25]/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>

        <motion.button
          onClick={handleNext}
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.9 }}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 backdrop-blur-xl border border-[#C81D25]/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>

        {/* View 360 Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute bottom-6 right-6 px-6 py-3 rounded-full bg-black/80 backdrop-blur-xl border border-[#C81D25] text-white opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center space-x-2 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#C81D25]/0 via-[#C81D25]/20 to-[#C81D25]/0 animate-pulse" />
          <Maximize2 className="w-5 h-5 relative z-10" />
          <span className="relative z-10 font-['Urbanist']">View in 360°</span>
        </motion.button>

        {/* Image Counter */}
        <div className="absolute top-6 left-6 px-4 py-2 rounded-full bg-black/60 backdrop-blur-xl border border-[#2B2B2B]">
          <span className="text-white font-['Space_Grotesk']">
            {selectedImage + 1} / {images.length}
          </span>
        </div>

        {/* Red Glow Effect */}
        <div className="absolute inset-0 border-2 border-[#C81D25]/0 group-hover:border-[#C81D25]/30 transition-all duration-500 pointer-events-none" />
      </div>

      {/* Thumbnail Strip */}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-[#C81D25] scrollbar-track-[#1A1A1A]">
        {images.map((image, index) => (
          <motion.button
            key={index}
            onClick={() => setSelectedImage(index)}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className={`relative flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
              selectedImage === index
                ? 'border-[#C81D25] shadow-lg shadow-[#C81D25]/50'
                : 'border-[#2B2B2B] hover:border-[#C81D25]/50'
            }`}
          >
            <img
              src={image}
              alt={`Thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
            
            {/* Selected Overlay */}
            {selectedImage === index && (
              <motion.div
                layoutId="selectedBorder"
                className="absolute inset-0 bg-[#C81D25]/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}

            {/* Hover Glow */}
            <div className={`absolute inset-0 bg-gradient-to-t from-[#C81D25]/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 ${
              selectedImage === index ? 'opacity-100' : ''
            }`} />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
