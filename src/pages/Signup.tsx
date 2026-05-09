import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Mail, Lock, User, Wind, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { BreathWave } from '../components/BreathWave';

export const Signup: React.FC = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: username });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'System rejection. Check protocols.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg relative flex items-center justify-center p-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(123,97,255,0.05),transparent)] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-brand-purple/10 rounded-2xl flex items-center justify-center mb-4 border border-brand-purple/30 shadow-[0_0_20px_rgba(123,97,255,0.2)]">
            <ShieldCheck className="text-brand-purple w-8 h-8" />
          </div>
          <h1 className="text-4xl font-display font-bold tracking-tight text-white mb-2">
            Establish<span className="text-brand-purple text-glow-purple">Link</span>
          </h1>
          <p className="text-gray-400 font-mono text-[10px] uppercase tracking-[0.3em]">New Entity Registration</p>
        </div>

        <div className="glass p-8 rounded-3xl relative">
          <div className="absolute -top-12 left-0 right-0 px-8">
             <BreathWave status="scanning" intensity={0.4} />
          </div>

          <form onSubmit={handleSignup} className="mt-28 space-y-5">
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center font-medium">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <User className="w-4 h-4 text-gray-500 group-focus-within:text-brand-purple transition-colors" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Entity Codename (Username)"
                  className="w-full bg-black/40 border border-brand-border rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all placeholder:text-gray-600"
                  required
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Mail className="w-4 h-4 text-gray-500 group-focus-within:text-brand-purple transition-colors" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Frequency Channel (Email)"
                  className="w-full bg-black/40 border border-brand-border rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all placeholder:text-gray-600"
                  required
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-gray-500 group-focus-within:text-brand-purple transition-colors" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Biometric Key Pattern (Password)"
                  className="w-full bg-black/40 border border-brand-border rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all placeholder:text-gray-600"
                  required
                />
              </div>
            </div>

            <div className="py-2">
              <div className="flex justify-between text-[10px] font-mono text-gray-500 mb-2 uppercase">
                <span>Passcode Strength</span>
                <span className="text-brand-purple">ENCRYPTED</span>
              </div>
              <div className="h-1 w-full bg-black/20 rounded-full overflow-hidden flex gap-1">
                <div className="h-full w-1/3 bg-brand-purple opacity-40 rounded-full"></div>
                <div className="h-full w-1/3 bg-brand-purple opacity-40 rounded-full"></div>
                <div className="h-full w-1/3 bg-brand-purple opacity-40 rounded-full animate-pulse"></div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-purple hover:bg-brand-purple/90 text-white font-bold py-3 rounded-xl shadow-[0_0_20px_rgba(123,97,255,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>COMMENCE ONBOARDING</span>
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-500">
            Already authenticated?{' '}
            <Link to="/login" className="text-brand-purple font-bold hover:underline">
              Access Terminal
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
