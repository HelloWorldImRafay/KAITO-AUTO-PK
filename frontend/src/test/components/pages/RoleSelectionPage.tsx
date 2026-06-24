import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  ShoppingCart, 
  Store, 
  Shield,
  ArrowRight,
  Globe,
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface RoleSelectionPageProps {
  onNavigate: (page: string, data?: any) => void;
}

type RoleType = 'buyer' | 'seller' | 'admin' | null;

interface Role {
  id: RoleType;
  icon: any;
  title: string;
  description: string;
  color: string;
}

export default function RoleSelectionPage({ onNavigate }: RoleSelectionPageProps) {
  const [selectedRole, setSelectedRole] = useState<RoleType>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const roles: Role[] = [
    {
      id: 'buyer',
      icon: ShoppingCart,
      title: 'Buyer',
      description: 'Discover and reserve premium pre-arrival vehicles from Japan',
      color: 'from-violet-500 to-purple-600'
    },
    {
      id: 'seller',
      icon: Store,
      title: 'Seller / Dealer',
      description: 'List vehicles, manage auctions, and grow your automotive business',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      id: 'admin',
      icon: Shield,
      title: 'Admin',
      description: 'Platform management with full system access and controls',
      color: 'from-indigo-600 to-violet-600'
    }
  ];

  const handleRoleSelect = (roleId: RoleType) => {
    setSelectedRole(roleId);
    setShowConfirmation(true);
  };

  const handleContinueToDashboard = () => {
    if (selectedRole === 'buyer') {
      onNavigate('buyer-dashboard', { role: selectedRole });
    } else if (selectedRole === 'seller') {
      onNavigate('seller-dashboard', { role: selectedRole });
    } else if (selectedRole === 'admin') {
      onNavigate('admin-dashboard', { role: selectedRole });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-violet-50/30 to-blue-50/30 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `radial-gradient(circle, #6C63FF 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Floating Gradient Orbs */}
      <motion.div
        className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-violet-400/20 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Header */}
      <div className="relative z-10 border-b border-gray-200/50 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl">
                KAITO<span className="text-violet-600">AUTO</span> PK
              </h1>
            </div>

            {/* Header Actions */}
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Globe className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-700">EN</span>
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <HelpCircle className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 py-16">
        {/* KYC Success Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-500/30 mb-6"
          >
            <CheckCircle2 className="w-10 h-10 text-white" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl lg:text-5xl text-gray-900 mb-4"
          >
            KYC Verification Successful
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Welcome to KaitoAuto PK. Select your role to continue and access your personalized dashboard.
          </motion.p>
        </motion.div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {roles.map((role, index) => {
            const Icon = role.icon;
            const isSelected = selectedRole === role.id;

            return (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => handleRoleSelect(role.id)}
                className={`relative bg-white rounded-2xl p-8 cursor-pointer transition-all duration-300 ${
                  isSelected
                    ? 'shadow-2xl shadow-violet-500/20 border-2 border-violet-500'
                    : 'shadow-lg hover:shadow-xl border-2 border-gray-100 hover:border-violet-200'
                }`}
              >
                {/* Selected Indicator */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 180 }}
                      className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg"
                    >
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl text-gray-900 mb-3">{role.title}</h3>
                <p className="text-gray-600 mb-6 min-h-[48px]">{role.description}</p>

                {/* Select Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-xl font-medium transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/30'
                      : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-violet-500 hover:to-purple-600 hover:text-white'
                  }`}
                >
                  {isSelected ? 'Selected' : 'Select Role'}
                </motion.button>

                {/* Animated Border Glow */}
                {isSelected && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: 'linear-gradient(90deg, #6C63FF, #8B5CF6, #6C63FF)',
                      backgroundSize: '200% 100%',
                      padding: '2px',
                      WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                      WebkitMaskComposite: 'xor',
                      maskComposite: 'exclude'
                    }}
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 0%', '0% 0%']
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-sm text-gray-500"
        >
          <p>All roles include: Secure transactions • Real-time notifications • 24/7 support</p>
        </motion.div>
      </div>

      {/* Floating Bottom CTA */}
      <AnimatePresence>
        {showConfirmation && selectedRole && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed bottom-0 left-0 right-0 z-50"
          >
            <div className="max-w-4xl mx-auto px-6 pb-6">
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg text-gray-900">Your dashboard is ready</h3>
                      <p className="text-sm text-gray-600">
                        Continue as <span className="font-medium text-violet-600">
                          {roles.find(r => r.id === selectedRole)?.title}
                        </span>
                      </p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleContinueToDashboard}
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white font-medium shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/40 transition-all flex items-center gap-2"
                  >
                    Enter Dashboard
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
