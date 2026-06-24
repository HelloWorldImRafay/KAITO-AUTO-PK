import { motion } from 'framer-motion';
import { CheckCircle2, FileText, AlertCircle } from 'lucide-react';

interface ConditionPanelProps {
  condition: {
    inspectionGrade: string;
    engineCondition: number;
    interiorGrade: number;
    exteriorGrade: number;
    remarks: string;
    certificateUrl?: string;
  };
}

export function ConditionPanel({ condition }: ConditionPanelProps) {
  const grades = [
    { label: 'Engine Condition', value: condition.engineCondition, icon: CheckCircle2 },
    { label: 'Interior Grade', value: condition.interiorGrade, icon: CheckCircle2 },
    { label: 'Exterior Grade', value: condition.exteriorGrade, icon: CheckCircle2 },
  ];

  return (
    <div className="space-y-8">
      {/* Title */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-['Montserrat'] text-[#C81D25] mb-2 uppercase tracking-wide">
          Vehicle Condition & Inspection
        </h2>
        <div className="h-1 w-32 bg-gradient-to-r from-[#C81D25] to-transparent" />
      </motion.div>

      {/* Inspection Grade Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative bg-gradient-to-br from-[#1A1A1A] to-black border border-[#C81D25]/30 rounded-2xl p-8 overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #C81D25 10px, #C81D25 11px)',
          }} />
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full bg-[#C81D25]/20 flex items-center justify-center border border-[#C81D25]">
                <CheckCircle2 className="w-8 h-8 text-[#C81D25]" />
              </div>
              <div>
                <p className="text-xs text-[#B5B5B5] uppercase tracking-widest mb-1 font-['Space_Grotesk']">
                  Inspection Grade
                </p>
                <p className="text-4xl font-['Montserrat'] text-white">
                  {condition.inspectionGrade}
                </p>
              </div>
            </div>

            {condition.certificateUrl && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-lg bg-[#C81D25] text-white flex items-center space-x-2 hover:bg-[#C81D25]/90 transition-colors duration-300"
              >
                <FileText className="w-5 h-5" />
                <span className="font-['Urbanist']">View Certificate</span>
              </motion.button>
            )}
          </div>

          {/* Condition Bars */}
          <div className="space-y-6">
            {grades.map((grade, index) => (
              <motion.div
                key={grade.label}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <grade.icon className="w-5 h-5 text-[#C81D25]" />
                    <span className="text-[#B5B5B5] font-['Space_Grotesk']">
                      {grade.label}
                    </span>
                  </div>
                  <span className="text-white font-['Urbanist']">
                    {grade.value}/10
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="relative h-3 bg-[#2B2B2B] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(grade.value / 10) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: 'easeOut' }}
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#C81D25] to-[#FF3B30] rounded-full relative overflow-hidden"
                  >
                    {/* Animated Glow */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      animate={{
                        x: ['-100%', '200%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 1,
                      }}
                    />
                  </motion.div>

                  {/* Subtle Pulse */}
                  <div className="absolute inset-0 bg-[#C81D25]/20 animate-pulse" style={{
                    width: `${(grade.value / 10) * 100}%`,
                  }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Remarks Section */}
      {condition.remarks && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-[#1A1A1A] border border-[#2B2B2B] rounded-xl p-6"
        >
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#C81D25]/10 border border-[#C81D25]/30 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-[#C81D25]" />
            </div>
            <div>
              <h3 className="text-white font-['Urbanist'] mb-2">
                Inspection Remarks
              </h3>
              <p className="text-[#B5B5B5] leading-relaxed">
                {condition.remarks}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
