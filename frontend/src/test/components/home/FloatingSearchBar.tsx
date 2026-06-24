import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export function FloatingSearchBar() {
  return (
    <section className="py-16 px-6 bg-gray-900">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Glass morphism search bar */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 shadow-2xl">
            <h3 className="text-white text-center mb-6 text-2xl">
              Find Your Dream Vehicle
            </h3>
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Input
                  type="text"
                  placeholder="Search by make, model, or stock number..."
                  className="w-full bg-black/30 border-white/20 text-white placeholder:text-gray-400 h-14 pr-12 rounded-lg focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
              </div>
              <Button className="bg-red-600 hover:bg-red-700 text-black px-8 h-14 rounded-lg hover:shadow-[0_0_20px_rgba(229,9,20,0.5)] transition-all duration-300">
                Search
              </Button>
            </div>

            {/* Quick filters */}
            <div className="flex flex-wrap gap-3 mt-6 justify-center">
              {["Toyota", "Nissan", "Honda", "Mazda", "Subaru"].map((brand) => (
                <button
                  key={brand}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-black rounded-lg transition-all duration-300"
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
