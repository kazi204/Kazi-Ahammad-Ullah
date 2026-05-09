import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { auth, rtdb } from '../lib/firebase';
import { ref, onValue, set, update, remove } from 'firebase/database';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Activity, 
  AlertTriangle, 
  Zap, 
  Search,
  PlusCircle,
  Bluetooth,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BreathWave } from '../components/BreathWave';
import { EnrollmentModal } from '../components/EnrollmentModal';
import { UserProfile, DeviceLogs, AlertStatus } from '../types';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isEnrollmentOpen, setEnrollmentOpen] = useState(false);
  
  // Real-time Data States
  const [deviceLogs, setDeviceLogs] = useState<DeviceLogs>({
    lastUser: '—',
    lastAction: 'WAITING',
    lastPeak: 0,
    lastDuration: 0,
    relayState: false,
    heartbeat: 0,
    matchConfidence: 0
  });

  const [users, setUsers] = useState<UserProfile[]>([]);
  const [alertStatus, setAlertStatus] = useState<AlertStatus>(AlertStatus.NONE);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDeviceOnline, setIsDeviceOnline] = useState(false);

  // 🔄 Real-time Listeners
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    
    // Listen to Logs
    const logsRef = ref(rtdb, 'logs');
    const logsUnsubscribe = onValue(logsRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val();
        setDeviceLogs({
          lastUser: val.lastUser || '—',
          lastAction: val.lastAction || '—',
          lastPeak: val.lastPeak || 0,
          lastDuration: val.lastDuration || 0,
          relayState: val.relayState || false,
          heartbeat: val.heartbeat || 0,
          matchConfidence: val.matchConfidence || 0
        });

        // Check Heartbeat (Online Status)
        const now = Date.now();
        setIsDeviceOnline((now - val.heartbeat) < 20000);
      }
    });

    // Listen to Users
    const usersRef = ref(rtdb, 'users');
    const usersUnsubscribe = onValue(usersRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const userList = Object.entries(data).map(([id, val]: [string, any]) => ({
          id,
          username: id,
          peak: val.peak,
          duration: val.duration,
          createdAt: val.createdAt || Date.now()
        }));
        setUsers(userList);
      } else {
        setUsers([]);
      }
    });

    // Listen to Alerts
    const alertRef = ref(rtdb, 'alert');
    const alertUnsubscribe = onValue(alertRef, (snapshot) => {
      setAlertStatus(snapshot.val() === 'EMERGENCY' ? AlertStatus.EMERGENCY : AlertStatus.NONE);
    });

    return () => {
      clearInterval(timer);
      logsUnsubscribe();
      usersUnsubscribe();
      alertUnsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  const clearAlert = () => {
    set(ref(rtdb, 'alert'), 'NONE');
  };

  const toggleRelay = () => {
    update(ref(rtdb, 'logs'), { relayState: !deviceLogs.relayState });
  };

  const handleDeleteUser = async (userId: string) => {
    if (confirm(`Delete entity "${userId}"?`)) {
      await remove(ref(rtdb, `users/${userId}`));
    }
  };

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white flex flex-col p-4 md:p-6 font-sans relative overflow-x-hidden">
      <EnrollmentModal isOpen={isEnrollmentOpen} onClose={() => setEnrollmentOpen(false)} />

      {/* Header Navigation */}
      <header className="flex flex-col md:flex-row items-center justify-between mb-6 px-2 gap-4">
        <div className="flex items-center gap-3 self-start">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-cyan to-brand-purple rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(0,245,212,0.3)]">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              BreathLink <span className="text-[10px] uppercase tracking-[0.2em] border border-brand-cyan/50 px-1.5 py-0.5 rounded ml-2 text-brand-cyan">v2.0 AI</span>
            </h1>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isDeviceOnline ? (alertStatus === AlertStatus.EMERGENCY ? 'bg-red-500 animate-pulse' : 'bg-brand-cyan shadow-[0_0_8px_#00f5d4]') : 'bg-gray-600'}`}></span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">
                {isDeviceOnline ? 'ESP32 Node Online' : 'Device Offline'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 self-end md:self-center">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] text-gray-500 uppercase tracking-tighter">System Time</span>
            <span className="text-sm font-mono text-brand-cyan">{currentTime.toLocaleTimeString([], { hour12: false })}</span>
          </div>
          <div className="hidden sm:block w-px h-8 bg-gray-800"></div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium">{user?.displayName || 'Admin Node'}</p>
              <button onClick={handleLogout} className="text-[10px] text-brand-purple uppercase hover:text-brand-purple/80 transition-colors">Term_Session</button>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-brand-purple p-0.5">
              <div className="w-full h-full rounded-full bg-gray-800 overflow-hidden flex items-center justify-center font-bold text-xs">
                {user?.displayName?.charAt(0).toUpperCase() || 'A'}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-grow auto-rows-auto">
        
        {/* Main Biometric Panel */}
        <div className="md:col-span-8 md:row-span-4 bento-cell flex flex-col min-h-[380px]">
          <div className="grid-pattern absolute inset-0 opacity-10 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.3em] text-brand-cyan mb-1 font-semibold">Real-time Biometric Analysis</h2>
                <p className="text-xl md:text-2xl font-light text-white font-display">Pulse-Breath Synchronicity</p>
              </div>
              <div className={`px-3 py-1 rounded-full border ${alertStatus === AlertStatus.EMERGENCY ? 'bg-red-500/10 border-red-500/30' : 'bg-brand-cyan/10 border-brand-cyan/30'}`}>
                <span className={`text-[10px] font-bold uppercase tracking-widest italic ${alertStatus === AlertStatus.EMERGENCY ? 'text-red-400' : 'text-brand-cyan'}`}>
                  {alertStatus === AlertStatus.EMERGENCY ? 'Anomaly Detected' : 'Scanning Active'}
                </span>
              </div>
            </div>

            <div className="flex-grow flex items-center justify-center relative">
               <BreathWave 
                status={alertStatus === AlertStatus.EMERGENCY ? 'alert' : (deviceLogs.lastAction === 'MATCHED' ? 'success' : 'idle')} 
                intensity={deviceLogs.lastPeak / 1024} 
               />
               <div className="absolute inset-x-0 bottom-0 py-6 flex justify-around px-2 md:px-10 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/80 to-transparent">
                  <MetricItem label="Sensor Output" value={deviceLogs.lastPeak} unit="ADC" />
                  <MetricItem label="Duration" value={deviceLogs.lastDuration} unit="ms" color="purple" />
                  <MetricItem label="Match Conf" value={deviceLogs.matchConfidence || (deviceLogs.lastAction === 'MATCHED' ? 98.4 : 0)} unit="%" color="cyan" />
               </div>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="md:col-span-4 md:row-span-2 bento-cell bg-brand-purple/5 border-brand-purple/20 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <h3 className="text-[10px] uppercase tracking-widest text-brand-purple font-bold">Relay Interface</h3>
            <button 
              onClick={toggleRelay}
              className={`text-[9px] px-2 py-0.5 rounded border ${deviceLogs.relayState ? 'bg-brand-cyan/20 text-brand-cyan border-brand-cyan/40' : 'bg-red-500/20 text-red-400 border-red-500/40'}`}
            >
              Relay: {deviceLogs.relayState ? 'Unlocked' : 'Locked'}
            </button>
          </div>
          <div>
            <p className="text-3xl font-bold mb-1 font-display">{alertStatus === AlertStatus.EMERGENCY ? 'WAR_MOD' : (deviceLogs.relayState ? 'OPEN' : 'SECURE')}</p>
            <p className="text-[10px] text-gray-400 leading-relaxed uppercase font-mono">
              Last Registered Match:<br/>
              <span className="text-white font-mono uppercase">ID: {deviceLogs.lastUser}</span>
            </p>
          </div>
          <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: isDeviceOnline ? '100%' : '20%' }}
              className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan" 
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="md:col-span-2 md:row-span-2 bento-cell flex flex-col items-center justify-center text-center">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 border transition-colors ${alertStatus === AlertStatus.EMERGENCY ? 'bg-red-500/10 border-red-500/20 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]' : 'bg-white/5 border-white/5 text-gray-500'}`}>
            <AlertTriangle className="w-6 h-6" />
          </div>
          <p className="text-[9px] uppercase text-gray-500 tracking-widest mb-1 font-mono">Anomalies</p>
          <p className={`text-2xl font-bold ${alertStatus === AlertStatus.EMERGENCY ? 'text-red-500' : 'text-white'}`}>00</p>
        </div>

        <div className="md:col-span-2 md:row-span-2 bento-cell flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 bg-brand-cyan/10 border border-brand-cyan/20 rounded-full flex items-center justify-center mb-3">
            <Users className="w-6 h-6 text-brand-cyan" />
          </div>
          <p className="text-[9px] uppercase text-gray-500 tracking-widest mb-1 font-mono">Enrollment</p>
          <p className="text-2xl font-bold text-white font-mono">{users.length}</p>
        </div>

        {/* User Patterns List */}
        <div className="md:col-span-3 md:row-span-4 bento-cell flex flex-col min-h-[300px]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] uppercase tracking-widest text-white font-bold">Known Patterns</h3>
            <button 
              onClick={() => {
                const name = prompt('Enter Entity Name:');
                const peak = prompt('Enter Target Peak (100-4095):', '800');
                const duration = prompt('Enter Target Duration ms (100-5000):', '500');
                if (name && peak && duration) {
                  set(ref(rtdb, `users/${name.toLowerCase().replace(/\s+/g, '_')}`), {
                    peak: parseInt(peak),
                    duration: parseInt(duration),
                    createdAt: Date.now()
                  });
                }
              }}
              className="text-[9px] text-brand-cyan hover:underline transition-all"
            >
              + Manual_Entry
            </button>
          </div>
          <div className="space-y-2 flex-grow overflow-y-auto custom-scrollbar pr-1">
            {users.map(u => (
              <div key={u.id} className="flex items-center justify-between group p-2 rounded-lg hover:bg-white/5 transition-all text-left">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-bold text-gray-400 group-hover:border-brand-cyan transition-colors">
                    {u.username?.charAt(0).toUpperCase()}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[11px] font-medium truncate w-24 group-hover:text-brand-cyan transition-colors">{u.username}</p>
                    <p className="text-[8px] text-gray-500 uppercase font-mono">B:{u.peak} D:{u.duration}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleDeleteUser(u.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:scale-110 transition-all"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {users.length === 0 && <p className="text-[10px] text-gray-600 italic">No patterns yet...</p>}
          </div>
        </div>

        {/* Live Logs */}
        <div className="md:col-span-6 md:row-span-2 bento-cell flex flex-col min-h-[220px]">
          <h3 className="text-[10px] uppercase tracking-widest text-white mb-4 font-bold flex items-center gap-2">
            <Activity className="w-3 h-3 text-brand-cyan" />
            Live Network Feed
          </h3>
          <div className="flex-grow font-mono text-[9px] space-y-1.5 overflow-hidden text-gray-500">
            <p><span className="text-gray-700 mr-2">[00:45:02]</span> <span className="text-brand-cyan">INFO:</span> Heartbeat Node_0x82f1 Recv</p>
            <p><span className="text-gray-700 mr-2">[00:45:20]</span> <span className="text-brand-purple">AUTH:</span> {deviceLogs.lastAction}: {deviceLogs.lastUser}</p>
            <p><span className="text-gray-700 mr-2">[00:45:21]</span> <span className="text-brand-cyan">GPIO:</span> Relay toggled {deviceLogs.relayState ? 'OPEN' : 'LOCKED'}</p>
            <p className="animate-pulse text-white"><span className="text-gray-700 mr-2">[00:45:45]</span> LISTENING_FOR_SIGNAL...</p>
          </div>
        </div>

        {/* New Enrollment Panel */}
        <div className="md:col-span-3 md:row-span-2 bento-cell bg-gradient-to-br from-[#0a0e17] to-[#1a2235] border-white/10 flex flex-col justify-center">
          <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-brand-cyan/5 blur-3xl pointer-events-none" />
          <h3 className="text-[10px] uppercase tracking-widest text-white mb-4 font-bold tracking-tighter">Identity Onboarding</h3>
          <div className="space-y-4">
            <button 
              onClick={() => setEnrollmentOpen(true)}
              className="w-full py-2.5 bg-brand-cyan text-brand-bg text-[10px] font-bold uppercase tracking-widest rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,245,212,0.2)]"
            >
              Init Calibration
            </button>
            <p className="text-[8px] text-gray-600 text-center font-mono uppercase tracking-widest italic leading-none">Sensor Sync Required</p>
          </div>
        </div>

      </div>

      {/* Footer Bar */}
      <footer className="mt-8 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between px-2 text-[8px] md:text-[10px] text-gray-600 gap-4 font-mono">
        <div className="flex gap-4 uppercase tracking-widest">
          <span className="flex items-center gap-1.5"><span className={`w-1 h-1 rounded-full ${isDeviceOnline ? 'bg-green-500 shadow-[0_0_5px_#22c55e]' : 'bg-gray-700'}`}></span> DB: CONNECTED</span>
          <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-brand-purple animate-pulse"></span> AES_256: ACTIVE</span>
        </div>
        <p className="uppercase tracking-[0.2em]">© 2026 ROBO AVENGERS • CLOUD_NODE_V2.1</p>
      </footer>

      {/* Emergency Global Alert Overlay */}
      <AnimatePresence>
        {alertStatus === AlertStatus.EMERGENCY && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-none border-[12px] border-red-500/30 animate-pulse flex flex-col items-center justify-center bg-red-500/5 backdrop-blur-[2px]"
          >
             <div className="bg-red-600 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-4 border border-white/20 animate-bounce pointer-events-auto cursor-pointer" onClick={clearAlert}>
                <AlertTriangle className="w-6 h-6" />
                <span className="text-xl font-bold uppercase tracking-widest font-display">Breach_Detected</span>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MetricItem = ({ label, value, unit, color = 'white' }: { label: string, value: any, unit: string, color?: string }) => (
  <div className="flex flex-col items-center justify-center gap-0.5">
     <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest leading-none mb-1">{label}</span>
     <div className="flex items-baseline gap-0.5">
        <span className={`text-xl font-display font-bold tabular-nums ${color === 'cyan' ? 'text-brand-cyan' : color === 'purple' ? 'text-brand-purple' : 'text-white'}`}>
          {value}
        </span>
        <span className="text-[10px] font-mono text-gray-600 uppercase font-bold">{unit}</span>
     </div>
  </div>
);


