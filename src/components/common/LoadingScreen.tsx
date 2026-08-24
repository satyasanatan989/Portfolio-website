import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Dna, Database, Terminal } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const loadingSteps = [
  { text: 'INITIALIZING FOOD SAFETY SYSTEM...', icon: ShieldCheck, progress: 25 },
  { text: 'CALIBRATING DATA & 7 QC TOOLS...', icon: Database, progress: 55 },
  { text: 'LOADING MOLECULAR ENVIRONMENT...', icon: Dna, progress: 85 },
  { text: 'WELCOME, EXPLORER.', icon: Terminal, progress: 100 }
];

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < loadingSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 600);
          }, 400);
          return prev;
        }
      });
    }, 700);

    return () => clearInterval(timer);
  }, [onComplete]);

  const StepIcon = loadingSteps[currentStep].icon;

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 bg-[#040711] flex flex-col items-center justify-center p-6 text-center"
        >
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.15)_0,transparent_60%)] pointer-events-none" />

          {/* Central Lab Core Animation */}
          <div className="relative mb-8">
            <div className="w-24 h-24 rounded-full border-2 border-cyan-500/30 border-t-cyan-400 animate-spin flex items-center justify-center" />
            <div className="absolute inset-0 flex items-center justify-center text-cyan-400">
              <StepIcon className="w-10 h-10 animate-pulse" />
            </div>
          </div>

          {/* Identity Title */}
          <h2 className="text-2xl font-extrabold tracking-widest text-white font-heading mb-2">
            PRABHASH KUMAR
          </h2>
          <p className="text-xs font-mono text-cyan-400 tracking-widest mb-6">
            FOOD TECHNOLOGY × FOOD SAFETY × AI × DATA
          </p>

          {/* Progress Bar */}
          <div className="w-64 sm:w-80 h-1.5 bg-gray-800 rounded-full overflow-hidden mb-4 border border-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-amber-400"
              initial={{ width: '0%' }}
              animate={{ width: `${loadingSteps[currentStep].progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>

          {/* Step Text */}
          <p className="text-xs font-mono text-gray-400 tracking-wider h-6">
            {loadingSteps[currentStep].text}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
