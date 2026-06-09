"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Flame, Home, LayoutGrid, Sparkles, UserRound } from 'lucide-react';
import type { Course } from '@/types/course';
import { CourseCard } from './course-card';
import { ActivityChart } from './activity-chart';

const navItems = [
  { label: 'Overview', icon: Home },
  { label: 'Courses', icon: BookOpen },
  { label: 'Stats', icon: LayoutGrid },
  { label: 'Profile', icon: UserRound },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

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

export function DashboardShell({ courses }: { courses: Course[] }) {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <main className="min-h-screen p-4 text-slate-100 lg:p-6 pb-24 md:pb-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[32px] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-violet-950/30 backdrop-blur-xl md:flex-row lg:p-6">
        
        {/* Sidebar for Desktop & Tablet */}
        <aside className="hidden md:flex flex-col gap-4 rounded-3xl border border-white/10 bg-black/30 p-4 md:w-20 lg:w-72 md:sticky md:top-6 md:h-[calc(100vh-3rem)] transition-all duration-300">
          <nav className="flex h-full flex-col gap-4" aria-label="Primary navigation">
            {/* Header logo/brand */}
            <div className="flex items-center gap-3 px-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-600 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30">
                <Flame className="h-5 w-5 animate-pulse" />
              </div>
              <div className="hidden lg:block overflow-hidden">
                <p className="text-[10px] uppercase tracking-[0.3em] text-violet-200/80 font-bold">NovaLearn</p>
                <h2 className="text-lg font-semibold text-white leading-tight">Student Hub</h2>
              </div>
            </div>

            {/* Streak widget (Tablet only shows collapsed icon, Desktop shows details) */}
            <div className="mt-2 rounded-2xl border border-violet-400/20 bg-violet-400/8 p-3 text-sm text-slate-200 flex items-center justify-center lg:justify-start gap-3">
              <Flame className="h-5 w-5 text-violet-300 animate-pulse shrink-0" />
              <div className="hidden lg:block">
                <p className="text-[10px] uppercase tracking-[0.2em] text-violet-200/90 font-semibold">Today</p>
                <p className="text-sm font-bold">8 lessons done</p>
              </div>
            </div>

            {/* Navigation links */}
            <ul className="flex flex-col gap-2 mt-4">
              {navItems.map((item) => {
                const isActive = activeTab === item.label;
                return (
                  <li key={item.label} className="relative">
                    {isActive && (
                      <motion.div
                        layoutId="activeNavBgDesktop"
                        className="absolute inset-0 rounded-2xl bg-violet-500/15 border border-violet-500/20 shadow-[inset_0_0_12px_rgba(168,85,247,0.1)]"
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      />
                    )}
                    <button
                      onClick={() => setActiveTab(item.label)}
                      className={`relative z-10 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors duration-200 ${
                        isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                      } justify-center lg:justify-start`}
                      title={item.label}
                    >
                      <item.icon className={`h-5 w-5 shrink-0 transition-colors ${isActive ? 'text-violet-400' : 'text-slate-400'}`} />
                      <span className="hidden lg:inline">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Premium Streak Goal Footer (Desktop only) */}
            <div className="hidden lg:block mt-auto rounded-3xl border border-emerald-400/20 bg-emerald-400/8 p-4 text-sm text-emerald-100">
              <div className="flex items-center gap-2 text-emerald-200">
                <Flame className="h-4 w-4" /> Streak
              </div>
              <p className="mt-2 text-2xl font-bold text-white">14 days</p>
            </div>
          </nav>
        </aside>

        {/* Bottom Navigation Bar for Mobile */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-slate-950/80 backdrop-blur-lg px-4 py-2 pb-safe shadow-2xl">
          <ul className="flex justify-around items-center" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = activeTab === item.label;
              return (
                <li key={item.label} className="relative flex-1 py-1">
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBgMobile"
                      className="absolute inset-x-2 inset-y-1 rounded-xl bg-violet-500/15 border border-violet-500/20"
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    />
                  )}
                  <button
                    onClick={() => setActiveTab(item.label)}
                    className={`relative z-10 flex flex-col items-center justify-center w-full gap-1 text-[10px] font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400'
                    }`}
                  >
                    <item.icon className={`h-5 w-5 transition-colors ${isActive ? 'text-violet-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Content Panel */}
        <section className="flex-1 rounded-3xl border border-white/10 bg-black/20 p-4 lg:p-6">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-violet-400 font-bold">Learning dashboard</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">NovaLearn Platform</h2>
            </div>
          </header>

          {/* Bento Grid layout: staggered child entry */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          >
            {/* Hero Greeting Tile */}
            <motion.article
              variants={tileVariants}
              whileHover={{ scale: 1.015 }}
              transition={hoverTransition}
              className="group relative overflow-hidden rounded-[28px] border border-violet-500/10 hover:border-violet-500/30 bg-gradient-to-br from-violet-950/20 via-slate-900/60 to-slate-950/80 p-6 shadow-2xl md:col-span-2 lg:col-span-2 min-h-[220px] flex flex-col justify-between"
            >
              <div className="absolute inset-0 border border-transparent group-hover:border-violet-500/20 rounded-[28px] transition-all duration-500 pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.15),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.08),transparent_30%)]" />
              <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-gradient-to-br from-violet-600/10 to-fuchsia-500/10 blur-3xl opacity-65 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 pointer-events-none" />

              <div className="relative z-10 flex flex-col justify-between h-full gap-6">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/8 px-3 py-1 text-xs font-medium text-violet-200">
                    <Sparkles className="h-3 w-3 animate-pulse" /> Live sync enabled
                  </span>
                  <h1 className="mt-4 text-3xl font-bold tracking-tight text-white lg:text-4xl">
                     Welcome back, <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">Maya</span>
                  </h1>
                  <p className="mt-2 text-sm text-slate-300 max-w-md">
                    Your learning path is current and ready for your next lesson.
                  </p>
                </div>
                
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                      <Flame className="h-6 w-6 animate-bounce" style={{ animationDuration: '3s' }} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-semibold">Current Streak</p>
                      <p className="text-lg font-bold text-white leading-tight">14 Days Active</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl border border-white/5 bg-white/5 px-4 py-2 text-xs text-slate-300">
                    <span>Next milestone: 15 days</span>
                  </div>
                </div>
              </div>
            </motion.article>

            {/* Focus Score Tile */}
            <motion.article
              variants={tileVariants}
              whileHover={{ scale: 1.015 }}
              transition={hoverTransition}
              className="group relative overflow-hidden rounded-[28px] border border-emerald-500/10 hover:border-emerald-500/30 bg-gradient-to-br from-emerald-950/20 via-slate-900/60 to-slate-950/80 p-6 shadow-xl flex flex-col justify-between"
            >
              <div className="absolute inset-0 border border-transparent group-hover:border-emerald-500/20 rounded-[28px] transition-all duration-500 pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.1),transparent_30%)]" />
              
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-400/90 font-semibold">Focus score</p>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-5xl font-extrabold text-white">92</span>
                  <span className="text-sm text-emerald-400 font-semibold">/100</span>
                </div>
              </div>
              
              <div className="mt-6 border-t border-white/5 pt-4">
                <p className="text-sm text-slate-300 leading-relaxed">
                  You are in the top <span className="text-emerald-400 font-semibold">8%</span> of learners this month.
                </p>
              </div>
            </motion.article>

            {/* Dynamic Course Tiles */}
            {courses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}

            {/* Contribution Graph Activity Tile */}
            <ActivityChart />
          </motion.div>
        </section>
      </div>
    </main>
  );
}
