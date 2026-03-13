import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface WorldMapProps {
  markers: Array<{ id: string, lat: number, lng: number, type: 'surplus' | 'shortage' | 'hub' | 'disaster' }>;
  lines?: Array<{ id: string, fromLat: number, fromLng: number, toLat: number, toLng: number, status: string }>;
}

// Simple projection for mock map display
const project = (lat: number, lng: number, width: number, height: number) => {
  const x = (lng + 180) * (width / 360);
  const y = (height / 2) - (lat * (height / 180));
  return { x, y };
};

export function WorldMap({ markers, lines = [] }: WorldMapProps) {
  const width = 800;
  const height = 400;

  // Generate an abstract grid to represent the world map
  const gridDots = useMemo(() => {
    const dots = [];
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 20; j++) {
        // Create an organic abstract shape mimicking continents loosely
        const x = (i / 40) * 360 - 180;
        const y = (j / 20) * 180 - 90;
        // Super simple mask for abstract continents
        const isLand = Math.sin(x/30) * Math.cos(y/20) > 0.2;
        if (isLand) {
          dots.push(project(y, x, width, height));
        }
      }
    }
    return dots;
  }, []);

  return (
    <div className="relative w-full aspect-[2/1] bg-secondary/20 rounded-xl overflow-hidden border border-white/5 border-b-0 shadow-inner">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full opacity-60">
        <defs>
          <radialGradient id="glowSurplus" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glowShortage" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Base Grid Dots */}
        {gridDots.map((dot, i) => (
          <circle key={i} cx={dot.x} cy={dot.y} r="1.5" fill="rgba(255,255,255,0.1)" />
        ))}

        {/* Lines / Transport Routes */}
        {lines.map((line, i) => {
          const from = project(line.fromLat, line.fromLng, width, height);
          const to = project(line.toLat, line.toLng, width, height);
          return (
            <motion.path
              key={line.id}
              d={`M ${from.x} ${from.y} Q ${(from.x + to.x)/2} ${(from.y + to.y)/2 - 50} ${to.x} ${to.y}`}
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeOpacity="0.6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          );
        })}

        {/* Markers */}
        {markers.map((marker, i) => {
          const pos = project(marker.lat, marker.lng, width, height);
          const isSurplus = marker.type === 'surplus';
          const isHub = marker.type === 'hub';
          const isDisaster = marker.type === 'disaster';
          
          let color = isSurplus ? 'hsl(var(--accent))' : 'hsl(var(--destructive))';
          if (isHub) color = 'hsl(var(--primary))';
          if (isDisaster) color = 'hsl(var(--warning))';

          return (
            <g key={marker.id} transform={`translate(${pos.x}, ${pos.y})`}>
              <motion.circle 
                r="12" 
                fill={isSurplus ? "url(#glowSurplus)" : "url(#glowShortage)"} 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              />
              <circle r="4" fill={color} />
              <circle r="6" fill="none" stroke={color} strokeWidth="1" opacity="0.8" />
            </g>
          );
        })}
      </svg>
      
      {/* Map Overlay Glow */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />
    </div>
  );
}
