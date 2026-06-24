import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X, SlidersHorizontal } from "lucide-react";
import { Button } from "../ui/button";
import { Slider } from "../ui/slider";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";

interface FilterSection {
  id: string;
  label: string;
  options?: string[];
  type: "checkbox" | "range";
}

interface LuxuryFilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LuxuryFilterSidebar({ isOpen, onClose }: LuxuryFilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "bodyType",
    "maker",
    "year",
  ]);
  const [yearRange, setYearRange] = useState([2015, 2024]);

  const filterSections: FilterSection[] = [
    {
      id: "bodyType",
      label: "Body Type",
      type: "checkbox",
      options: ["Sedan", "SUV", "Coupe", "Hatchback", "Convertible", "Wagon"],
    },
    {
      id: "maker",
      label: "Maker",
      type: "checkbox",
      options: ["Toyota", "Nissan", "Honda", "Mazda", "Subaru", "Mitsubishi", "Lexus", "Infiniti"],
    },
    {
      id: "year",
      label: "Year",
      type: "range",
    },
    {
      id: "fuelType",
      label: "Fuel Type",
      type: "checkbox",
      options: ["Gasoline", "Diesel", "Hybrid", "Electric"],
    },
    {
      id: "driveSystem",
      label: "Drive System",
      type: "checkbox",
      options: ["2WD", "4WD", "AWD", "RWD", "FWD"],
    },
    {
      id: "transmission",
      label: "Transmission",
      type: "checkbox",
      options: ["Automatic", "Manual", "CVT"],
    },
    {
      id: "damageType",
      label: "Damage Type",
      type: "checkbox",
      options: ["None", "Minor", "Repaired", "For Parts"],
    },
  ];

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay for mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 h-screen w-80 bg-[#0D0D0D]/95 backdrop-blur-xl border-r border-white/10 z-50 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent"
          >
            {/* Header */}
            <div className="sticky top-0 bg-black/95 backdrop-blur-xl border-b border-white/10 p-6 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-5 w-5 text-red-500" />
                <h2 className="text-black tracking-wide">Filters</h2>
              </div>
              <button
                onClick={onClose}
                className="lg:hidden text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Filter Sections */}
            <div className="p-6 space-y-4">
              {filterSections.map((section) => (
                <div
                  key={section.id}
                  className="border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm overflow-hidden hover:border-red-600/30 transition-colors"
                >
                  {/* Section Header */}
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                  >
                    <span className="text-black text-sm tracking-wide">
                      {section.label}
                    </span>
                    <motion.div
                      animate={{ rotate: expandedSections.includes(section.id) ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-4 w-4 text-gray-400" />
                    </motion.div>
                  </button>

                  {/* Section Content */}
                  <AnimatePresence>
                    {expandedSections.includes(section.id) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 pt-0 space-y-3">
                          {section.type === "checkbox" && section.options?.map((option) => (
                            <div key={option} className="flex items-center space-x-3 group">
                              <Checkbox
                                id={`${section.id}-${option}`}
                                className="border-white/30 data-[state=checked]:bg-red-600 data-[state=checked]:border-red-600"
                              />
                              <Label
                                htmlFor={`${section.id}-${option}`}
                                className="text-sm text-gray-400 group-hover:text-gray-300 cursor-pointer transition-colors"
                              >
                                {option}
                              </Label>
                            </div>
                          ))}

                          {section.type === "range" && section.id === "year" && (
                            <div className="space-y-4">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-400">
                                  <span className="text-red-500 font-mono">{yearRange[0]}</span>
                                </span>
                                <span className="text-gray-400">
                                  <span className="text-red-500 font-mono">{yearRange[1]}</span>
                                </span>
                              </div>
                              <Slider
                                min={1990}
                                max={2024}
                                step={1}
                                value={yearRange}
                                onValueChange={setYearRange}
                                className="w-full"
                              />
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="sticky bottom-0 bg-black/95 backdrop-blur-xl border-t border-white/10 p-6 space-y-3">
              <Button
                className="w-full bg-red-600 hover:bg-red-700 text-black rounded-lg h-12 shadow-lg hover:shadow-xl hover:shadow-red-600/50 transition-all"
              >
                Apply Filters
              </Button>
              <Button
                variant="ghost"
                className="w-full text-black hover:text-white hover:bg-white/10 rounded-lg h-12 transition-all"
              >
                Clear All
              </Button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
