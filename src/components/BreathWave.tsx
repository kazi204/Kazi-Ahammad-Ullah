import React, { useRef, useEffect } from 'react';

interface BreathWaveProps {
  intensity?: number; // 0 to 1
  status?: 'idle' | 'scanning' | 'success' | 'alert';
}

export const BreathWave: React.FC<BreathWaveProps> = ({ intensity = 0.2, status = 'idle' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let phase = 0;

    const render = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      // Colors based on status
      let strokeColor = '#00f5d4'; 
      let glowColor = 'rgba(0, 245, 212, 0.5)';
      
      if (status === 'success') {
        strokeColor = '#00f5d4';
        glowColor = 'rgba(0, 245, 212, 0.8)';
      } else if (status === 'alert') {
        strokeColor = '#ef4444';
        glowColor = 'rgba(239, 68, 68, 0.8)';
      } else if (status === 'scanning') {
        strokeColor = '#7b61ff';
        glowColor = 'rgba(123, 97, 255, 0.8)';
      }

      const drawWave = (offset: number, scale: number, opacity: number, lineWidth: number) => {
        ctx.beginPath();
        ctx.lineWidth = lineWidth;
        ctx.strokeStyle = strokeColor;
        ctx.globalAlpha = opacity;
        ctx.shadowBlur = status === 'alert' ? 20 : 10;
        ctx.shadowColor = glowColor;

        const centerY = height / 2;
        const amplitude = (height / 3) * (status === 'idle' ? 0.2 : intensity + 0.4);
        const frequency = 0.015;

        ctx.moveTo(0, centerY);

        for (let x = 0; x <= width; x += 2) {
          const y = centerY + Math.sin(x * frequency + phase + offset) * amplitude * scale;
          ctx.lineTo(x, y);
        }

        ctx.stroke();
      };

      // Draw background noise
      ctx.globalAlpha = 0.05;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for(let i=0; i<height; i+=10) {
        ctx.moveTo(0, i);
        ctx.lineTo(width, i);
      }
      ctx.stroke();

      drawWave(0, 1, 0.8, 3);
      drawWave(Math.PI / 2, 0.6, 0.3, 1);
      drawWave(Math.PI, 0.4, 0.1, 1);

      phase += status === 'idle' ? 0.03 : 0.08;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [intensity, status]);

  return (
    <div className="relative w-full flex-grow flex items-center justify-center overflow-hidden min-h-[180px]">
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={200}
        className="w-full h-full opacity-80"
      />
      
      {/* Waveform Visualization Overlay */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
        <div className="w-[1px] h-full bg-brand-cyan/20 absolute left-1/2" />
        <div className="w-16 h-16 rounded-full border border-brand-cyan/10 animate-ping absolute" />
      </div>
    </div>
  );
};
