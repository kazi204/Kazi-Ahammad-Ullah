import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { BreathWave } from '../components/BreathWave';
import { Github, Mail, Lock, Eye, EyeOff, Wind } from 'lucide-react';
import { motion } from 'motion/react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError('Invalid credentials or system offline.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg relative flex items-center justify-center p-6 overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-brand-cyan/20 rounded-full"
            initial={{ x: Math.random() * 100 + '%', y: '110%' }}
            animate={{ y: '-10%' }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 10
            }}
          />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-brand-cyan/10 rounded-2xl flex items-center justify-center mb-4 border border-brand-cyan/30 shadow-[0_0_20px_rgba(0,245,212,0.2)]">
            <Wind className="text-brand-cyan w-8 h-8" />
          </div>
          <h1 className="text-4xl font-display font-bold tracking-tight text-white mb-2">
            Breath<span className="text-brand-cyan">Link</span>
          </h1>
          <p className="text-gray-400 font-mono text-[10px] uppercase tracking-[0.3em]">Biometric Auth Node_01</p>
        </div>

        <div className="glass p-8 rounded-3xl relative">
          <div className="absolute -top-12 left-0 right-0 px-8">
             <BreathWave status="idle" intensity={0.1} />
          </div>

          <form onSubmit={handleLogin} className="mt-28 space-y-5">
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center font-medium animate-shake">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Mail className="w-4 h-4 text-gray-500 group-focus-within:text-brand-cyan transition-colors" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Network ID (Email)"
                  className="w-full bg-black/40 border border-brand-border rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all placeholder:text-gray-600"
                  required
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-gray-500 group-focus-within:text-brand-cyan transition-colors" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Security Key"
                  className="w-full bg-black/40 border border-brand-border rounded-xl py-3 pl-12 pr-12 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all placeholder:text-gray-600"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-4 flex items-center text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between px-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-brand-border bg-black/40 text-brand-cyan focus:ring-brand-cyan focus:ring-offset-black" />
                <span className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors">Remember node</span>
              </label>
              <Link to="/forgot-password" size="sm" className="text-xs text-brand-cyan hover:text-brand-cyan/80 font-medium transition-colors">
                Recover Key
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-cyan hover:bg-brand-cyan/90 text-brand-bg font-bold py-3 rounded-xl shadow-[0_0_20px_rgba(0,245,212,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
              {loading ? (
                <div className="w-5 h-5 border-2 border-brand-bg border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Wind className="w-4 h-4" />
                  <span>INITIALIZE AUTH</span>
                </>
              )}
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-brand-border"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-mono">
                <span className="bg-brand-card/80 px-4 text-gray-600">Cross-Verify</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button
                type="button"
                onClick={signInWithGoogle}
                className="w-full glass hover:bg-white/5 py-3 rounded-xl flex items-center justify-center gap-3 text-sm font-medium transition-all"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="G" />
                <span>Sync with Google Node</span>
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-xs text-gray-500">
            Unregistered entity?{' '}
            <Link to="/signup" className="text-brand-cyan font-bold hover:underline">
              Establish Connection
            </Link>
          </p>
        </div>
        
        {/* Footer info */}
        <div className="mt-8 flex justify-center gap-6 opacity-30">
          <span className="text-[8px] font-mono tracking-widest text-white">ENCRYPTION: AES-256</span>
          <span className="text-[8px] font-mono tracking-widest text-white">LOCATION: ASIA-SOUTH-01</span>
          <span className="text-[8px] font-mono tracking-widest text-white">Uptime: 99.99%</span>
        </div>
      </motion.div>
    </div>
  );
};
