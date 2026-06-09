"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, TrendingUp } from 'lucide-react';

const data = [
  { day: 'Mon', value: 42, hours: '3.2 hrs' },
  { day: 'Tue', value: 68, hours: '4.8 hrs' },
  { day: 'Wed', value: 54, hours: '3.8 hrs' },
  { day: 'Thu', value: 82, hours: '5.8 hrs' },
  { day: 'Fri', value: 61, hours: '4.3 hrs' },
  { day: 'Sat', value: 92, hours: '6.5 hrs' },
  { day: 'Sun', value: 75, hours: '5.3 hrs' },
];

const tileVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 22,
    },
  },
};

const hoverTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 20,
};

// Canvas Dimensions
const CANVAS_WIDTH = 500;
const CANVAS_HEIGHT = 160;
const PADDING_X = 40;
const PADDING_Y = 20;

// Compute Coordinates
const points = data.map((d, i) => {
  const x = PADDING_X + (i * (CANVAS_WIDTH - PADDING_X * 2)) / (data.length - 1);
  const y = CANVAS_HEIGHT - PADDING_Y - (d.value / 100) * (CANVAS_HEIGHT - PADDING_Y * 2);
  return { x, y };
});

// Generate Bezier path string
const getBezierPath = (pts: { x: number; y: number }[]) => {
  let path = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const curr = pts[i];
    const next = pts[i + 1];
    const cpX1 = curr.x + (next.x - curr.x) / 2;
    const cpY1 = curr.y;
    const cpX2 = curr.x + (next.x - curr.x) / 2;
    const cpY2 = next.y;
    path += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${next.x} ${next.y}`;
  }
  return path;
};

const linePath = getBezierPath(points);
const areaPath = `${linePath} L ${points[points.length - 1].x} ${CANVAS_HEIGHT - PADDING_Y} L ${points[0].x} ${CANVAS_HEIGHT - PADDING_Y} Z`;

export function ActivityChart() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <motion.article
      variants={tileVariants}
      whileHover={{ scale: 1.015 }}
      transition={hoverTransition}
      className="group relative overflow-hidden rounded-[28px] border border-white/5 hover:border-violet-500/30 bg-gradient-to-br from-white/5 via-slate-900/60 to-slate-950/80 p-5 shadow-xl transition-colors duration-500 md:col-span-2 lg:col-span-2"
    >
      {/* Glow Effects */}
      <div className="absolute inset-0 border border-transparent group-hover:border-violet-500/20 rounded-[28px] transition-all duration-500 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.08),transparent_35%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col h-full justify-between gap-5">
        
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-violet-400 font-bold">Performance</p>
              <h3 className="text-lg font-bold text-white tracking-tight">Focus & Activity Trends</h3>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/8 px-3 py-1 text-xs text-emerald-400 font-medium">
            <Sparkles className="h-3 w-3" /> +12% this week
          </div>
        </div>

        {/* Chart Area */}
        <div className="relative flex-1 rounded-2xl border border-white/5 bg-black/45 p-4 flex flex-col justify-end">
          
          {/* SVG Canvas Container */}
          <div className="relative w-full h-[160px]">
            <svg
              className="w-full h-full overflow-visible"
              viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
              preserveAspectRatio="none"
            >
              <defs>
                {/* Neon Drop Shadow Filter */}
                <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Multicolored Gradient for curve */}
                <linearGradient id="curveGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#a855f7" /> {/* Violet */}
                  <stop offset="50%" stopColor="#ec4899" /> {/* Fuchsia */}
                  <stop offset="100%" stopColor="#06b6d4" /> {/* Cyan */}
                </linearGradient>

                {/* Area Gradient */}
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              {[0.25, 0.5, 0.75].map((ratio, i) => {
                const yPos = PADDING_Y + ratio * (CANVAS_HEIGHT - PADDING_Y * 2);
                return (
                  <line
                    key={i}
                    x1={PADDING_X}
                    y1={yPos}
                    x2={CANVAS_WIDTH - PADDING_X}
                    y2={yPos}
                    stroke="rgba(255, 255, 255, 0.05)"
                    strokeDasharray="4 4"
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* Glowing Gradient Area Under Curve */}
              <path d={areaPath} fill="url(#areaGradient)" />

              {/* Glow Behind the Line */}
              <path
                d={linePath}
                fill="none"
                stroke="url(#curveGradient)"
                strokeWidth="4"
                opacity="0.3"
                filter="url(#neonGlow)"
              />

              {/* Main Glowing Neon Curve */}
              <path
                d={linePath}
                fill="none"
                stroke="url(#curveGradient)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Interactive Hover Dotted Vertical line */}
              {hoveredIndex !== null && (
                <line
                  x1={points[hoveredIndex].x}
                  y1={PADDING_Y}
                  x2={points[hoveredIndex].x}
                  y2={CANVAS_HEIGHT - PADDING_Y}
                  stroke="rgba(168, 85, 247, 0.3)"
                  strokeDasharray="4 4"
                  strokeWidth="1.5"
                />
              )}

              {/* Interactive Circles / Nodes */}
              {points.map((pt, i) => {
                const isHovered = hoveredIndex === i;
                return (
                  <g key={i}>
                    {/* Invisible larger hover catcher */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="16"
                      fill="transparent"
                      className="cursor-pointer pointer-events-auto"
                      onMouseEnter={() => setHoveredIndex(i)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    />
                    
                    {/* Glowing outer aura on hover */}
                    {isHovered && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="12"
                        fill="url(#curveGradient)"
                        opacity="0.2"
                      />
                    )}

                    {/* Small inner node dot */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 6 : 4}
                      fill={isHovered ? "#0f172a" : "url(#curveGradient)"}
                      stroke={isHovered ? "url(#curveGradient)" : "none"}
                      strokeWidth={isHovered ? 2.5 : 0}
                      className="transition-all duration-200 pointer-events-none"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Custom Interactive Tooltip Overlay */}
            <AnimatePresence>
              {hoveredIndex !== null && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.12 }}
                  style={{
                    position: 'absolute',
                    left: `${((points[hoveredIndex].x / CANVAS_WIDTH) * 100)}%`,
                    top: `${((points[hoveredIndex].y / CANVAS_HEIGHT) * 100) - 30}%`,
                    transform: 'translate(-50%, -100%)',
                  }}
                  className="z-20 pointer-events-none rounded-xl border border-violet-500/35 bg-slate-950/95 px-3 py-1.5 text-center shadow-2xl shadow-black/80"
                >
                  <p className="text-xs font-extrabold text-white whitespace-nowrap">{data[hoveredIndex].hours}</p>
                  <p className="text-[8px] uppercase tracking-wider text-violet-300 font-bold">{data[hoveredIndex].day}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* X-Axis Labels */}
          <div className="flex justify-between px-7 mt-3 border-t border-white/5 pt-2">
            {data.map((d, i) => (
              <span
                key={i}
                className={`text-[10px] font-bold tracking-wider transition-colors duration-200 ${
                  hoveredIndex === i ? 'text-violet-400' : 'text-slate-500'
                }`}
              >
                {d.day}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Statistics Summary */}
        <div className="flex justify-between items-center text-xs text-slate-400 border-t border-white/5 pt-3">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-violet-400" />
            <span>Weekly Average: <strong className="text-white">4.8 hrs</strong></span>
          </div>
          <span>Total: <strong className="text-white">33.6 hrs</strong></span>
        </div>

      </div>
    </motion.article>
  );
}
