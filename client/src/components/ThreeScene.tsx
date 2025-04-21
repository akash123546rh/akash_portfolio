import { useState } from "react";

interface ThreeSceneProps {
  className?: string;
}

// Simplified static version that doesn't use Three.js at all
export default function ThreeScene({ className = "" }: ThreeSceneProps) {
  const [hovered, setHovered] = useState(false);

  // Render a static SVG component that resembles a 3D object
  return (
    <div 
      className={`${className} flex items-center justify-center bg-slate-800/10 relative overflow-hidden`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-violet-500/10 z-0"></div>
      <div className={`relative transform transition-transform duration-700 ${hovered ? 'scale-110' : 'scale-100'}`}>
        <svg 
          width="200" 
          height="200" 
          viewBox="0 0 200 200" 
          className="drop-shadow-lg"
        >
          {/* Background circle with gradient */}
          <circle 
            cx="100" 
            cy="100" 
            r="80" 
            fill="url(#sphereGradient)" 
            className="opacity-90"
          />
          
          {/* Wireframe circles */}
          <circle 
            cx="100" 
            cy="100" 
            r="85" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1" 
            className="opacity-30"
          />
          <circle 
            cx="100" 
            cy="100" 
            r="90" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="0.5" 
            className="opacity-20"
          />
          
          {/* Center letter "A" */}
          <text 
            x="100" 
            y="115" 
            textAnchor="middle" 
            fontSize="70" 
            fontWeight="bold" 
            fill="currentColor" 
            className="text-primary"
          >A</text>
          
          {/* Particle effect dots */}
          {Array.from({length: 30}).map((_, i) => (
            <circle 
              key={i}
              cx={100 + Math.sin(i) * (50 + Math.random() * 50)} 
              cy={100 + Math.cos(i) * (50 + Math.random() * 50)}
              r={Math.random() * 1.5}
              fill="currentColor"
              className="opacity-60"
            />
          ))}
          
          {/* Gradient definition */}
          <defs>
            <radialGradient id="sphereGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.8" />
              <stop offset="80%" stopColor="var(--color-primary)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.1" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
