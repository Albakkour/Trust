
import React, { useEffect, useState } from 'react';

export const ModernBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Small delay/smoothing could be added here, but lowering multiplier is more performant
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Grid Pattern - Even more subtle */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03]" 
           style={{ backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`, backgroundSize: '60px 60px' }}>
      </div>

      {/* Floating Orbs - Reduced size, opacity and movement factor */}
      <div 
        className="absolute w-[400px] h-[400px] bg-primary/5 dark:bg-primary/3 rounded-full blur-[100px] transition-transform duration-1000 ease-out"
        style={{ 
          transform: `translate(${mousePos.x * 0.02}px, ${mousePos.y * 0.02}px)`,
          top: '5%',
          left: '-2%'
        }}
      />
      <div 
        className="absolute w-[350px] h-[350px] bg-secondary/5 dark:bg-secondary/3 rounded-full blur-[100px] transition-transform duration-1000 ease-out animate-float"
        style={{ 
          transform: `translate(${mousePos.x * -0.01}px, ${mousePos.y * -0.01}px)`,
          bottom: '10%',
          right: '8%'
        }}
      />
      <div 
        className="absolute w-[300px] h-[300px] bg-accent/5 dark:bg-accent/3 rounded-full blur-[100px] transition-transform duration-700 ease-out"
        style={{ 
          transform: `translate(${mousePos.x * 0.01}px, ${mousePos.y * -0.01}px)`,
          top: '35%',
          right: '25%'
        }}
      />

      {/* Subtle Vignette for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50/20 dark:to-slate-950/20 pointer-events-none"></div>
    </div>
  );
};
