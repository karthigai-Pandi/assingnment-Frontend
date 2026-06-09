"use client";

import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import type { Course } from '@/types/course';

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

export function CourseCard({ course }: { course: Course; index: number }) {
  // Dynamically resolve the Lucide icon, fallback to BookOpen if it doesn't exist
  const IconComponent = (Icons[course.icon_name as keyof typeof Icons] || Icons.BookOpen) as React.ComponentType<any>;

  return (
    <motion.article
      variants={tileVariants}
      whileHover={{ scale: 1.015 }}
      transition={hoverTransition}
      className="group relative overflow-hidden rounded-[28px] border border-white/5 hover:border-violet-500/30 bg-gradient-to-br from-white/5 via-slate-900/60 to-slate-950/80 p-5 shadow-xl transition-colors duration-500"
    >
      {/* Subtle border glow outline */}
      <div className="absolute inset-0 border border-transparent group-hover:border-violet-500/20 rounded-[28px] transition-all duration-500 pointer-events-none" />
      
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.08),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(6,182,212,0.04),transparent_30%)] pointer-events-none" />
      
      {/* Ambient glowing blob on hover */}
      <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-gradient-to-br from-violet-600/5 to-cyan-500/5 blur-2xl opacity-40 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700 pointer-events-none" />

      <div className="relative z-10 flex h-full flex-col gap-4 justify-between">
        <div className="flex items-center justify-between">
          <div className="rounded-2xl border border-violet-500/20 bg-violet-500/10 p-3 text-violet-300 group-hover:text-violet-200 group-hover:border-violet-500/40 transition-colors duration-300">
            <IconComponent className="h-5 w-5" />
          </div>
          <span className="rounded-full border border-white/5 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-300 group-hover:text-violet-300 transition-colors duration-300">Live</span>
        </div>

        <div className="mt-2">
          <h3 className="text-lg font-semibold text-white tracking-tight group-hover:text-violet-100 transition-colors duration-300">{course.title}</h3>
          <p className="mt-1 text-xs text-slate-400">Progress synced from Supabase</p>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            <span>Completion</span>
            <span className="text-slate-200 group-hover:text-violet-300 transition-colors duration-300">{course.progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-2 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 origin-left"
              style={{ width: `${course.progress}%` }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
