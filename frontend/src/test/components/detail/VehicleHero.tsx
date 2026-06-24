import { motion } from 'framer-motion';
import { Calendar, MapPin, Gauge, Fuel } from 'lucide-react';

interface VehicleHeroProps {
  vehicle: {
    name: string;
    stockNumber: string;
    status: string;
    imageUrl: string;
    bidPrice: string;
    mileage: string;
    fuelType: string;
    condition: string;
    eta: string;
  };
}

export function VehicleHero({ vehicle }: VehicleHeroProps) {
  const statusColors = {
    Available: 'bg-[#C81D25]',
    'Pre-Arrival': 'bg-yellow-500',
    Sold: 'bg-gray-500',
  };

  return (
    <div className="relative w-full h-[70vh] min-h-[600px] overflow-hidden">
      {/* Hero Image with Darkened Edges */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/30 to-black z-10" />
        <img
          src={vehicle.imageUrl}
          alt={vehicle.name}
          className="w-full h-full object-cover"
        />
        
        {/* Ambient Red Reflection */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#C81D25]/20 via-[#C81D25]/5 to-transparent z-10" />
      </div>

      {/* Overlay Data Card */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute bottom-0 left-0 right-0 z-20"
      >
        <div className="max-w-[1800px] mx-auto px-6 pb-6">
          <div className="bg-gradient-to-b from-black/60 to-black/90 backdrop-blur-2xl rounded-2xl border border-[#C81D25]/20 p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <motion.h1
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-5xl font-['Montserrat'] text-white mb-2 tracking-tight"
                >
                  {vehicle.name}
                </motion.h1>
                <motion.p
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-[#B5B5B5] font-['Space_Grotesk']"
                >
                  Stock #{vehicle.stockNumber}
                </motion.p>
              </div>

              {/* Status Badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7, type: 'spring' }}
                className="relative"
              >
                <div className={`absolute inset-0 ${statusColors[vehicle.status as keyof typeof statusColors]} blur-xl opacity-50`} />
                <div className={`relative px-6 py-3 ${statusColors[vehicle.status as keyof typeof statusColors]} rounded-full`}>
                  <span className="text-white uppercase tracking-wider font-['Urbanist']">
                    {vehicle.status}
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Info Bar */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { icon: Gauge, label: 'Bid Price', value: vehicle.bidPrice },
                { icon: Gauge, label: 'Mileage', value: vehicle.mileage },
                { icon: Fuel, label: 'Fuel Type', value: vehicle.fuelType },
                { icon: Calendar, label: 'Condition', value: vehicle.condition },
                { icon: MapPin, label: 'ETA', value: vehicle.eta },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="relative group cursor-pointer"
                >
                  {/* Red Divider */}
                  {index < 4 && (
                    <div className="hidden md:block absolute -right-2 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-gradient-to-b from-transparent via-[#C81D25] to-transparent" />
                  )}
                  
                  <div className="bg-[#1A1A1A]/50 border border-[#2B2B2B] rounded-lg p-4 transition-all duration-300 group-hover:border-[#C81D25] relative overflow-hidden">
                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-[#C81D25]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center space-x-2 mb-2">
                        <item.icon className="w-4 h-4 text-[#C81D25]" />
                        <span className="text-xs text-[#B5B5B5] uppercase tracking-wider font-['Space_Grotesk']">
                          {item.label}
                        </span>
                      </div>
                      <p className="text-white font-['Urbanist']">{item.value}</p>
                    </div>

                    {/* Animated Border */}
                    <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C81D25] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
