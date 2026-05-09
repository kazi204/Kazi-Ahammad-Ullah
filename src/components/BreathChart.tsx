import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { time: '00:00', value: 400 },
  { time: '04:00', value: 300 },
  { time: '08:00', value: 600 },
  { time: '12:00', value: 800 },
  { time: '16:00', value: 500 },
  { time: '20:00', value: 900 },
  { time: '23:59', value: 700 },
];

export const BreathChart: React.FC = () => {
  return (
    <div className="h-64 sm:h-80 w-full glass rounded-3xl p-6 border-0 group">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-display font-bold text-white">LUNG_FREQUENCY_ANALYSIS</h3>
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Historical Authentication Pattern</p>
        </div>
        <div className="flex gap-2">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-brand-cyan shadow-[0_0_5px_rgba(0,245,212,0.8)]" />
              <span className="text-[10px] font-mono text-gray-400">Peak Avg</span>
           </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00f5d4" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00f5d4" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#4b5563', fontSize: 10, fontFamily: 'monospace' }} 
          />
          <YAxis 
            hide 
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#10141e', 
              borderColor: 'rgba(0,245,212,0.2)', 
              borderRadius: '12px',
              fontSize: '12px',
              fontFamily: 'monospace'
            }} 
            itemStyle={{ color: '#00f5d4' }}
          />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#00f5d4" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorValue)" 
            animationDuration={2000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
