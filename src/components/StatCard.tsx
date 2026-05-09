import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: 'cyan' | 'purple' | 'red';
  trend?: string;
  trendUp?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, color, trend, trendUp }) => {
  const colorMap = {
    cyan: 'border-brand-cyan/20 bg-brand-cyan/5',
    purple: 'border-brand-purple/20 bg-brand-purple/5',
    red: 'border-red-500/20 bg-red-500/5',
  };

  const textMap = {
    cyan: 'text-brand-cyan',
    purple: 'text-brand-purple',
    red: 'text-red-400',
  };

  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.02 }}
      className={`bento-cell flex flex-col justify-between ${colorMap[color]}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-black/40 border border-white/10 ${textMap[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${trendUp ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 mb-1 leading-none">{title}</p>
        <p className="text-2xl font-display font-bold text-white tracking-tight">{value}</p>
      </div>
      
      <div className="absolute top-2 right-2">
        <div className={`w-1 h-1 rounded-full animate-pulse ${textMap[color].replace('text-', 'bg-')}`} />
      </div>
    </motion.div>
  );
};
