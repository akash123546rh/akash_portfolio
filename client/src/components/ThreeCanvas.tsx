import React from 'react';
import { useTheme } from 'next-themes';

// Simplified version without Three.js
const ThreeCanvas: React.FC = () => {
  const { theme } = useTheme();
  
  // Create a CSS-only background with a gradient
  return (
    <div className="absolute top-0 left-0 w-full h-full z-0">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-slate-800/5 to-violet-600/10"></div>
      
      {/* Add a subtle pattern */}
      <div className="absolute inset-0" 
           style={{ 
             backgroundImage: `radial-gradient(circle, rgba(99, 102, 241, 0.1) 1px, transparent 1px)`, 
             backgroundSize: '30px 30px' 
           }}></div>
      
      {/* Mobile optimization - hide on small screens */}
      <div className="absolute inset-0 md:hidden bg-slate-900/5"></div>
    </div>
  );
};

export default ThreeCanvas;
