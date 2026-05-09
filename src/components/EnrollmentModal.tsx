import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Zap, CheckCircle, Shield } from 'lucide-react';
import { rtdb } from '../lib/firebase';
import { ref, set } from 'firebase/database';

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EnrollmentModal: React.FC<EnrollmentModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const startCalibration = async () => {
    if (!name) return;
    
    setLoading(true);
    try {
      await set(ref(rtdb, 'enrollment'), {
        active: true,
        name: name.toLowerCase().replace(/\s+/g, '_')
      });
      
      setStep(2);
      // Simulate progress since we don't have a hardware feedback loop in the UI yet
      setTimeout(() => setStep(3), 3000);
    } catch (err) {
      console.error('Enrollment error:', err);
      alert('Failed to send command to ESP32: ' + (err instanceof Error ? err.message : String(err)));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-6">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="absolute inset-0 bg-[#0a0e17]/90 backdrop-blur-md" 
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="w-full max-w-lg bg-[#111827] border border-white/10 rounded-[40px] p-8 relative overflow-hidden shadow-2xl"
      >
        <button onClick={handleClose} className="absolute top-6 right-6 text-gray-500 hover:text-white z-20">
          <X className="w-6 h-6" />
        </button>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8 text-left">
            <div className="w-12 h-12 bg-brand-purple/10 rounded-2xl flex items-center justify-center border border-brand-purple/20">
              <Shield className="text-brand-purple w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">Pattern Enrollment</h2>
              <p className="text-[10px] font-mono text-brand-purple uppercase tracking-[0.2em]">CALIBRATION_PROTOCOL_V4</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 text-left"
              >
                <p className="text-gray-400 text-sm leading-relaxed">
                  Enter the identity descriptor for the new biometric node. The ESP32 will initiate calibration upon signal broadcast.
                </p>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-brand-purple" />
                  <input 
                    type="text" 
                    placeholder="Entity Name (e.g. tahmid)" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#0a0e17] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all text-white"
                  />
                </div>
                <button 
                  onClick={startCalibration}
                  disabled={!name || loading}
                  className="w-full bg-brand-purple hover:bg-brand-purple/90 text-white font-bold py-4 rounded-2xl shadow-[0_0_20px_rgba(123,97,255,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Zap className="w-5 h-5" />
                  )}
                  {loading ? 'SENDING SIGNAL...' : 'INITIALIZE SENSORS'}
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10 py-4"
              >
                <div className="text-center space-y-4">
                  <p className="text-xs font-mono text-brand-purple uppercase animate-pulse">Scanning LUNG_PROFILE_NODE...</p>
                  <p className="text-gray-400 text-sm">Please perform a full breath cycle into the sensor now.</p>
                </div>
                
                <div className="relative h-2 w-full bg-black/40 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3 }}
                    className="h-full bg-brand-purple shadow-[0_0_15px_rgba(123,97,255,0.8)]"
                  />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-6"
              >
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/20 mx-auto">
                   <CheckCircle className="text-green-500 w-10 h-10 animate-bounce" />
                </div>
                <div>
                   <h3 className="text-2xl font-display font-bold text-white mb-2">Signal Broadcasted</h3>
                   <p className="text-gray-400 text-sm">ESP32 is now in enrollment mode for '{name}'. Pattern will auto-index upon completion.</p>
                </div>
                <button 
                  onClick={handleClose}
                  className="w-full bg-brand-cyan text-[#0a0e17] font-bold py-4 rounded-2xl transition-all uppercase tracking-widest text-xs"
                >
                  Confirm & Monitor
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {step === 2 && (
          <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-[linear-gradient(transparent,rgba(123,97,255,0.4),transparent)] animate-[scan_2s_linear_infinite]" />
        )}
      </motion.div>
    </div>
  );
};
