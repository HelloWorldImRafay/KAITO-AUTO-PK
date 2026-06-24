import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  Camera, 
  CheckCircle2, 
  ShoppingCart, 
  Car, 
  Users, 
  Shield,
  Lock,
  FileCheck,
  User,
  ArrowRight
} from 'lucide-react';


interface IdentityVerificationPageProps {
  onNavigate: (page: string) => void;
}

type UploadStatus = 'empty' | 'uploading' | 'completed';

interface KYCState {
  cnicFront: UploadStatus;
  cnicBack: UploadStatus;
  selfie: UploadStatus;
}

type RoleType = 'buyer' | 'seller' | 'dealer' | 'admin' | null;

export default function IdentityVerificationPage({ onNavigate }: IdentityVerificationPageProps) {
  const [kycState, setKycState] = useState<KYCState>({
    cnicFront: 'empty',
    cnicBack: 'empty',
    selfie: 'empty'
  });
  
  const [selectedRole, setSelectedRole] = useState<RoleType>(null);
  const [isDragging, setIsDragging] = useState<string | null>(null);

  const handleFileUpload = (field: keyof KYCState, file: File | null) => {
    if (!file) return;
    
    setKycState(prev => ({ ...prev, [field]: 'uploading' }));
    
    // Simulate upload
    setTimeout(() => {
      setKycState(prev => ({ ...prev, [field]: 'completed' }));
    }, 1500);
  };

  const handleDragOver = (e: React.DragEvent, field: string) => {
    e.preventDefault();
    setIsDragging(field);
  };

  const handleDragLeave = () => {
    setIsDragging(null);
  };

  const handleDrop = (e: React.DragEvent, field: keyof KYCState) => {
    e.preventDefault();
    setIsDragging(null);
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      handleFileUpload(field, file);
    }
  };

  const isKYCComplete = 
    kycState.cnicFront === 'completed' && 
    kycState.cnicBack === 'completed' && 
    kycState.selfie === 'completed';

  const canContinue = isKYCComplete && selectedRole !== null && selectedRole !== 'admin';

  const roles = [
    {
      id: 'buyer' as const,
      icon: ShoppingCart,
      title: 'Buyer',
      description: 'Discover and reserve pre-arrival vehicles.',
      available: true
    },
    {
      id: 'seller' as const,
      icon: Car,
      title: 'Seller',
      description: 'List and sell your vehicles on the marketplace.',
      available: true
    },
    {
      id: 'dealer' as const,
      icon: Users,
      title: 'Dealer',
      description: 'High-volume accounts with advanced tools.',
      available: true
    },
    {
      id: 'admin' as const,
      icon: Shield,
      title: 'Admin',
      description: 'Restricted role for platform operators.',
      available: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1931] via-[#0d1f3d] to-[#0A1931] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#1A73E8] rounded-full opacity-10 blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500 rounded-full opacity-10 blur-[120px]"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Automotive Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" 
          style={{
            backgroundImage: `linear-gradient(#1A73E8 1px, transparent 1px), linear-gradient(90deg, #1A73E8 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Header with Logo and Progress */}
      <div className="relative z-10 pt-8 pb-6 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl text-white tracking-wider">
              KAITO<span className="text-[#1A73E8]">AUTO</span> PK
            </h1>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between max-w-3xl mx-auto">
              {['Account', 'Identity', 'Role', 'Done'].map((step, index) => (
                <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <motion.div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                        index === 1
                          ? 'bg-[#1A73E8] border-[#1A73E8] shadow-lg shadow-[#1A73E8]/50'
                          : index < 1
                          ? 'bg-green-500 border-green-500'
                          : 'bg-[#0A1931] border-gray-600'
                      }`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {index < 1 ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : (
                        <span className="text-white text-sm">{index + 1}</span>
                      )}
                    </motion.div>
                    <span className={`mt-2 text-xs ${index === 1 ? 'text-[#1A73E8]' : 'text-gray-400'}`}>
                      {step}
                    </span>
                  </div>
                  {index < 3 && (
                    <div className="flex-1 h-0.5 bg-gray-700 mx-2 relative overflow-hidden">
                      {index < 1 && (
                        <motion.div
                          className="absolute inset-0 bg-green-500"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          style={{ transformOrigin: 'left' }}
                        />
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Welcome Message */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <p className="text-gray-300 text-sm max-w-2xl mx-auto">
              Welcome, your account was created successfully. Please complete identity verification and choose your role to continue.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-6 lg:px-12 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* KYC Verification Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-2xl relative overflow-hidden group"
            >
              {/* Card Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1A73E8]/10 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#1A73E8]/20 flex items-center justify-center">
                    <FileCheck className="w-6 h-6 text-[#1A73E8]" />
                  </div>
                  <div>
                    <h2 className="text-xl text-white">Identity Verification (KYC)</h2>
                    <p className="text-sm text-gray-400">Secure your account by verifying your CNIC or Passport</p>
                  </div>
                </div>

                {/* Document Uploads */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {/* CNIC Front */}
                  <UploadBox
                    label="CNIC/Passport Front"
                    status={kycState.cnicFront}
                    isDragging={isDragging === 'cnicFront'}
                    onDragOver={(e) => handleDragOver(e, 'cnicFront')}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, 'cnicFront')}
                    onChange={(e) => handleFileUpload('cnicFront', e.target.files?.[0] || null)}
                  />

                  {/* CNIC Back */}
                  <UploadBox
                    label="CNIC/Passport Back"
                    status={kycState.cnicBack}
                    isDragging={isDragging === 'cnicBack'}
                    onDragOver={(e) => handleDragOver(e, 'cnicBack')}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, 'cnicBack')}
                    onChange={(e) => handleFileUpload('cnicBack', e.target.files?.[0] || null)}
                  />
                </div>

                {/* Selfie Verification */}
                <div className="mb-6">
                  <label className="block text-sm text-gray-400 mb-3">Liveness Verification</label>
                  <div
                    className={`relative h-48 rounded-xl border-2 border-dashed ${
                      kycState.selfie === 'completed'
                        ? 'border-green-500 bg-green-500/10'
                        : isDragging === 'selfie'
                        ? 'border-[#1A73E8] bg-[#1A73E8]/20'
                        : 'border-white/20 bg-white/5'
                    } flex flex-col items-center justify-center cursor-pointer transition-all group/selfie hover:border-[#1A73E8] hover:bg-[#1A73E8]/10`}
                    onDragOver={(e) => handleDragOver(e, 'selfie')}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, 'selfie')}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) => handleFileUpload('selfie', e.target.files?.[0] || null)}
                    />
                    
                    {kycState.selfie === 'completed' ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-center"
                      >
                        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-2" />
                        <p className="text-green-400">Selfie Verified</p>
                      </motion.div>
                    ) : kycState.selfie === 'uploading' ? (
                      <div className="text-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-12 h-12 border-4 border-[#1A73E8] border-t-transparent rounded-full mx-auto mb-2"
                        />
                        <p className="text-gray-400">Processing...</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-20 h-20 rounded-full border-4 border-dashed border-[#1A73E8] flex items-center justify-center mx-auto mb-3 group-hover/selfie:border-solid"
                        >
                          <Camera className="w-8 h-8 text-[#1A73E8]" />
                        </motion.div>
                        <p className="text-white mb-1">Take a quick selfie</p>
                        <p className="text-xs text-gray-400">For liveness verification</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Verification Checklist */}
                <div className="bg-white/5 rounded-xl p-4 space-y-3">
                  <ChecklistItem
                    label="OCR Accuracy"
                    completed={kycState.cnicFront === 'completed' && kycState.cnicBack === 'completed'}
                  />
                  <ChecklistItem
                    label="Identity Match"
                    completed={kycState.selfie === 'completed'}
                  />
                  <ChecklistItem
                    label="Liveness Check"
                    completed={isKYCComplete}
                  />
                </div>

                {/* Start Verification Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full mt-6 py-4 rounded-xl font-medium transition-all ${
                    isKYCComplete
                      ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                      : 'bg-gradient-to-r from-[#1A73E8] to-cyan-500 text-white shadow-lg shadow-[#1A73E8]/30 hover:shadow-[#1A73E8]/50'
                  }`}
                  disabled={isKYCComplete}
                >
                  {isKYCComplete ? (
                    <span className="flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Verification Complete
                    </span>
                  ) : (
                    'Start Verification'
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Role Selection Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-2xl relative overflow-hidden group"
            >
              {/* Card Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-[#1A73E8]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <User className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h2 className="text-xl text-white">Choose Your Role</h2>
                    <p className="text-sm text-gray-400">Select how you want to use KaitoAuto PK</p>
                  </div>
                </div>

                {/* Role Tiles */}
                <div className="grid grid-cols-1 gap-4">
                  {roles.map((role, index) => {
                    const Icon = role.icon;
                    const isSelected = selectedRole === role.id;
                    const isDisabled = !role.available;

                    return (
                      <motion.div
                        key={role.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        whileHover={role.available ? { scale: 1.02, y: -2 } : {}}
                        onClick={() => role.available && setSelectedRole(role.id)}
                        className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
                          isDisabled
                            ? 'bg-white/[0.02] border-white/5 opacity-50 cursor-not-allowed'
                            : isSelected
                            ? 'bg-gradient-to-br from-[#1A73E8]/20 to-cyan-500/20 border-[#1A73E8] shadow-lg shadow-[#1A73E8]/30'
                            : 'bg-white/5 border-white/10 hover:border-[#1A73E8]/50 hover:bg-white/10'
                        }`}
                      >
                        {/* Selected Indicator */}
                        <AnimatePresence>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0, rotate: 180 }}
                              className="absolute top-4 right-4"
                            >
                              <CheckCircle2 className="w-6 h-6 text-[#1A73E8]" />
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Lock Icon for Disabled */}
                        {isDisabled && (
                          <div className="absolute top-4 right-4">
                            <Lock className="w-5 h-5 text-gray-500" />
                          </div>
                        )}

                        <div className="flex items-start gap-4">
                          <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                            isDisabled
                              ? 'bg-white/5'
                              : isSelected
                              ? 'bg-[#1A73E8]'
                              : 'bg-white/10'
                          }`}>
                            <Icon className={`w-7 h-7 ${
                              isDisabled
                                ? 'text-gray-600'
                                : isSelected
                                ? 'text-white'
                                : 'text-[#1A73E8]'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <h3 className={`text-lg mb-1 ${
                              isDisabled ? 'text-gray-500' : 'text-white'
                            }`}>
                              {role.title}
                            </h3>
                            <p className={`text-sm ${
                              isDisabled ? 'text-gray-600' : 'text-gray-400'
                            }`}>
                              {role.description}
                            </p>
                          </div>
                        </div>

                        {/* Animated Border Glow */}
                        {isSelected && (
                          <motion.div
                            className="absolute inset-0 rounded-xl"
                            style={{
                              background: 'linear-gradient(90deg, #1A73E8, cyan, #1A73E8)',
                              backgroundSize: '200% 100%'
                            }}
                            animate={{
                              backgroundPosition: ['0% 0%', '100% 0%', '0% 0%']
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "linear"
                            }}
                          >
                            <div className="absolute inset-[2px] rounded-xl bg-[#0A1931]" />
                          </motion.div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {/* Role Selection Status */}
                <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Selected Role:</span>
                    <span className={`font-medium ${
                      selectedRole ? 'text-[#1A73E8]' : 'text-gray-500'
                    }`}>
                      {selectedRole ? roles.find(r => r.id === selectedRole)?.title : 'None'}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Action Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5 }}
        className="fixed bottom-0 left-0 right-0 bg-[#0A1931]/80 backdrop-blur-xl border-t border-white/10 shadow-2xl z-50"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-white mb-1">You're almost done</p>
              <p className="text-sm text-gray-400">
                {!isKYCComplete
                  ? 'Complete identity verification to continue'
                  : !selectedRole || selectedRole === 'admin'
                  ? 'Select a valid role to continue'
                  : 'Ready to continue to dashboard'}
              </p>
            </div>
            <motion.button
              whileHover={canContinue ? { scale: 1.05 } : {}}
              whileTap={canContinue ? { scale: 0.95 } : {}}
              onClick={() => canContinue && onNavigate('vehicle-discovery')}
              disabled={!canContinue}
              className={`px-8 py-4 rounded-xl font-medium flex items-center gap-3 transition-all ${
                canContinue
                  ? 'bg-gradient-to-r from-[#1A73E8] to-cyan-500 text-white shadow-lg shadow-[#1A73E8]/50 hover:shadow-[#1A73E8]/70'
                  : 'bg-white/10 text-gray-500 cursor-not-allowed'
              }`}
            >
              Continue to Dashboard
              <ArrowRight className={`w-5 h-5 transition-transform ${
                canContinue ? 'group-hover:translate-x-1' : ''
              }`} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Upload Box Component
interface UploadBoxProps {
  label: string;
  status: UploadStatus;
  isDragging: boolean;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function UploadBox({ label, status, isDragging, onDragOver, onDragLeave, onDrop, onChange }: UploadBoxProps) {
  return (
    <div>
      <label className="block text-sm text-gray-400 mb-2">{label}</label>
      <div
        className={`relative h-32 rounded-xl border-2 border-dashed ${
          status === 'completed'
            ? 'border-green-500 bg-green-500/10'
            : isDragging
            ? 'border-[#1A73E8] bg-[#1A73E8]/20'
            : 'border-white/20 bg-white/5'
        } flex flex-col items-center justify-center cursor-pointer transition-all group hover:border-[#1A73E8] hover:bg-[#1A73E8]/10`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <input
          type="file"
          accept="image/*"
          className="absolute inset-0 opacity-0 cursor-pointer"
          onChange={onChange}
        />
        
        {status === 'completed' ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <CheckCircle2 className="w-10 h-10 text-green-500" />
          </motion.div>
        ) : status === 'uploading' ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-8 h-8 border-3 border-[#1A73E8] border-t-transparent rounded-full"
          />
        ) : (
          <>
            <Upload className="w-8 h-8 text-[#1A73E8] mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-xs text-gray-400 text-center px-2">
              Upload clear image<br />JPG/PNG
            </p>
          </>
        )}
      </div>
    </div>
  );
}

// Checklist Item Component
interface ChecklistItemProps {
  label: string;
  completed: boolean;
}

function ChecklistItem({ label, completed }: ChecklistItemProps) {
  return (
    <div className="flex items-center gap-3">
      <motion.div
        initial={false}
        animate={{
          backgroundColor: completed ? '#10b981' : 'rgba(255, 255, 255, 0.1)',
          borderColor: completed ? '#10b981' : 'rgba(255, 255, 255, 0.2)'
        }}
        className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
      >
        <AnimatePresence>
          {completed && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
            >
              <CheckCircle2 className="w-4 h-4 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      <span className={`text-sm ${completed ? 'text-green-400' : 'text-gray-400'}`}>
        {label}
      </span>
    </div>
  );
}