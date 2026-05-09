import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Mail, ArrowLeft, RefreshCw, KeyRound } from 'lucide-react';
import { motion } from 'motion/react';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage('Recovery protocol initiated. Check your frequency channel (email).');
    } catch (err: any) {
      setError('Protocol failure. Identity not found in node.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg relative flex items-center justify-center p-6 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full max-w-sm z-10"
      >
        <Link to="/login" className="flex items-center gap-2 text-gray-400 hover:text-brand-cyan transition-colors mb-8 group w-fit">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-mono uppercase tracking-widest">Back to Secure Entry</span>
        </Link>

        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-brand-cyan/10 rounded-full flex items-center justify-center mb-4 border border-brand-cyan/20">
            <KeyRound className="text-brand-cyan w-8 h-8" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Protocol Recovery</h1>
          <p className="text-gray-400 text-center text-sm px-4">
            Identity lost? Re-verify your node frequency to regain access.
          </p>
        </div>

        <div className="glass p-8 rounded-3xl">
          <form onSubmit={handleReset} className="space-y-6">
            {message && (
              <div className="p-3 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs text-center font-medium">
                {message}
              </div>
            )}
            
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center font-medium">
                {error}
              </div>
            )}

            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Mail className="w-4 h-4 text-gray-500 group-focus-within:text-brand-cyan transition-colors" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Linked Entity Email"
                className="w-full bg-black/40 border border-brand-border rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all placeholder:text-gray-600"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-cyan hover:bg-brand-cyan/90 text-brand-bg font-bold py-3 rounded-xl shadow-[0_0_20px_rgba(0,245,212,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-brand-bg border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  <span>START RECOVERY</span>
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-12 pt-8 border-t border-brand-border/30">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-[10px] font-mono text-gray-500 uppercase mb-1">Status</p>
              <p className="text-[10px] font-mono text-white">RECOVERY_READY</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-[10px] font-mono text-gray-500 uppercase mb-1">Encrypted</p>
              <p className="text-[10px] font-mono text-brand-cyan">ENABLED</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
