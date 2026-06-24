import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { DetailHeader } from '../detail/DetailHeader';
import { VehicleHero } from '../detail/VehicleHero';
import { ImageGallery } from '../detail/ImageGallery';
import { TechnicalDataPanel } from '../detail/TechnicalDataPanel';
import { ConditionPanel } from '../detail/ConditionPanel';
import { BidPanel } from '../detail/BidPanel';
import { DetailFooter } from '../detail/DetailFooter';

interface VehicleDetailPageProps {
  onNavigate: (page: string, data?: any) => void;
  vehicle?: any;
}

export function VehicleDetailPage({ onNavigate, vehicle: vehicleProp }: VehicleDetailPageProps) {
  // Use provided vehicle data or fallback to mock data
  const defaultVehicle = {
    name: 'Mercedes-Benz EQC AMG Line',
    year: '2020',
    stockNumber: 'MB-EQC-2020-001',
    status: 'Available',
    imageUrl: 'https://images.unsplash.com/photo-1760662690939-73971aaad92b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMG1lcmNlZGVzJTIwY2FyJTIwZnJvbnR8ZW58MXx8fHwxNzYxODU5MjkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    bidPrice: '¥4,500,000',
    mileage: '38,500 km',
    fuelType: 'Electric',
    condition: 'Grade 4.5',
    eta: 'Dec 2024',
  };

  // Map vehicle data from discovery format to detail format
  const vehicle = vehicleProp ? {
    name: `${vehicleProp.maker} ${vehicleProp.model}`,
    year: vehicleProp.year?.toString() || '2020',
    stockNumber: vehicleProp.stockNumber || 'N/A',
    status: vehicleProp.status === 'available' ? 'Available' : vehicleProp.status === 'pre-arrival' ? 'Pre-Arrival' : 'Sold',
    imageUrl: vehicleProp.image || defaultVehicle.imageUrl,
    bidPrice: `$${vehicleProp.highestBid?.toLocaleString()}` || defaultVehicle.bidPrice,
    mileage: defaultVehicle.mileage,
    fuelType: defaultVehicle.fuelType,
    condition: defaultVehicle.condition,
    eta: defaultVehicle.eta,
  } : defaultVehicle;

  const images = [
    vehicle.imageUrl,
    'https://images.unsplash.com/photo-1609465397944-be1ce3ebda61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBpbnRlcmlvciUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjE4NTU5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1715598147171-12a86aad5b63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjByZWFyJTIwdmlld3xlbnwxfHx8fDE3NjE4NTU5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1681529360408-9c5e6fee9a56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBlbmdpbmUlMjBiYXl8ZW58MXx8fHwxNzYxNzg0OTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1612895889733-814f45ae878f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBzaWRlJTIwcHJvZmlsZXxlbnwxfHx8fDE3NjE4NTkyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1610743231615-b027c8b74610?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB3aGVlbCUyMGRldGFpbHxlbnwxfHx8fDE3NjE3NzMyMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  ];

  const vehicleNameParts = vehicle.name.split(' ');
  const maker = vehicleNameParts.slice(0, -1).join(' ') || 'Mercedes-Benz';
  const model = vehicleNameParts.slice(-1)[0] || 'EQC AMG Line';

  const technicalData = {
    stockNumber: vehicle.stockNumber,
    maker: maker,
    model: model,
    year: vehicle.year,
    conditionRating: 'Grade 4.5/5',
    chassisNumber: 'WDD2474091N012345',
    mileage: '38,500 km',
    color: 'Obsidian Black Metallic',
    fuelType: 'Electric (80 kWh Battery)',
    transmission: 'Automatic',
    driveSystem: '4MATIC (AWD)',
    steeringPosition: 'Right Hand Drive (RHD)',
    location: 'Osaka, Japan',
    eta: 'December 15, 2024',
  };

  const condition = {
    inspectionGrade: '4.5',
    engineCondition: 9,
    interiorGrade: 9,
    exteriorGrade: 8,
    remarks: 'Excellent condition with minimal wear. Battery health at 95%. All electronic systems functioning perfectly. Minor paint scratches on rear bumper. Interior immaculate with leather seats showing no signs of wear. Original Mercedes-Benz floor mats included.',
    certificateUrl: '#',
  };

  const currentBidValue = vehicleProp?.highestBid || 4500000;
  const bidInfo = {
    currentBid: vehicle.bidPrice,
    currentBidJPY: currentBidValue,
    estimatedTotalJPY: Math.round(currentBidValue * 1.15),
    estimatedTotalPKR: Math.round(currentBidValue * 2.4),
    activeBidders: 7,
    timeRemaining: '2d 14h',
    saleStatus: vehicle.status === 'Available' ? 'Auction Live' : vehicle.status,
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <DetailHeader onNavigate={onNavigate} />

      {/* Hero Section */}
      <VehicleHero vehicle={vehicle} />

      {/* Back Button */}
      <div className="max-w-[1800px] mx-auto px-6 py-8">
        <motion.button
          onClick={() => onNavigate('vehicle-discovery')}
          whileHover={{ x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 text-[#B5B5B5] hover:text-[#C81D25] transition-colors duration-300 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:text-[#C81D25] transition-colors duration-300" />
          <span className="font-['Urbanist']">Back to Discovery</span>
        </motion.button>
      </div>

      {/* Main Content */}
      <div className="max-w-[1800px] mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Images & Technical Data */}
          <div className="lg:col-span-2 space-y-16">
            {/* Image Gallery */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <ImageGallery images={images} />
            </motion.div>

            {/* Technical Data */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <TechnicalDataPanel data={technicalData} />
            </motion.div>

            {/* Condition Panel */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <ConditionPanel condition={condition} />
            </motion.div>
          </div>

          {/* Right Column - Bid Panel (Sticky) */}
          <div className="lg:col-span-1">
            <BidPanel bidInfo={bidInfo} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <DetailFooter />

      {/* Ambient Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C81D25]/5 rounded-full blur-[150px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#C81D25]/5 rounded-full blur-[150px]"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </div>
  );
}
