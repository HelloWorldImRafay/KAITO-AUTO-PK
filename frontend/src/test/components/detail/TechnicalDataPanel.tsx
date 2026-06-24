import { motion } from 'framer-motion';

interface TechnicalDataPanelProps {
  data: {
    stockNumber: string;
    maker: string;
    model: string;
    year: string;
    conditionRating: string;
    chassisNumber: string;
    mileage: string;
    color: string;
    fuelType: string;
    transmission: string;
    driveSystem: string;
    steeringPosition: string;
    location: string;
    eta: string;
  };
}

export function TechnicalDataPanel({ data }: TechnicalDataPanelProps) {
  const specs = [
    { label: 'Stock Number', value: data.stockNumber },
    { label: 'Maker', value: data.maker },
    { label: 'Model', value: data.model },
    { label: 'Year', value: data.year },
    { label: 'Condition Rating', value: data.conditionRating },
    { label: 'Chassis Number', value: data.chassisNumber },
    { label: 'Mileage', value: data.mileage },
    { label: 'Color', value: data.color },
    { label: 'Fuel Type', value: data.fuelType },
    { label: 'Transmission', value: data.transmission },
    { label: 'Drive System', value: data.driveSystem },
    { label: 'Steering Position', value: data.steeringPosition },
    { label: 'Location', value: data.location },
    { label: 'ETA', value: data.eta },
  ];

  return (
    <div className="relative">
      {/* Background Grid Lines */}
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-2 gap-[1px]">
          {Array.from({ length: 28 }).map((_, i) => (
            <div key={i} className="border border-[#C81D25]" />
          ))}
        </div>
      </div>

      {/* Title */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-['Montserrat'] text-white mb-2 uppercase tracking-wide">
          Technical Specifications
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-[#C81D25] to-transparent" />
      </motion.div>

      {/* Specs Grid */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4">
        {specs.map((spec, index) => (
          <motion.div
            key={spec.label}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            whileHover={{ scale: 1.02, x: 5 }}
            className="relative group"
          >
            <div className="bg-[#1A1A1A] border border-[#2B2B2B] rounded-lg p-5 transition-all duration-300 group-hover:border-[#C81D25] group-hover:bg-[#1A1A1A]/80 overflow-hidden">
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#C81D25]/0 via-[#C81D25]/5 to-[#C81D25]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="relative z-10">
                <p className="text-xs text-[#B5B5B5] uppercase tracking-widest mb-2 font-['Space_Grotesk']">
                  {spec.label}
                </p>
                <p className="text-white font-['Urbanist'] text-lg">
                  {spec.value}
                </p>
              </div>

              {/* Animated Corner Accent */}
              <div className="absolute bottom-0 right-0 w-0 h-[2px] bg-[#C81D25] group-hover:w-full transition-all duration-500 origin-right" />
              <div className="absolute bottom-0 right-0 w-[2px] h-0 bg-[#C81D25] group-hover:h-full transition-all duration-500 origin-bottom delay-100" />
            </div>

            {/* Metallic Shine Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
              style={{ pointerEvents: 'none' }}
            />
          </motion.div>
        ))}
      </div>

      {/* Bottom Red Strip */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-8 h-[2px] bg-gradient-to-r from-transparent via-[#C81D25] to-transparent"
      />
    </div>
  );
}
