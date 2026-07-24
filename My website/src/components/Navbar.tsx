import React from 'react';
import { Sparkles, Target, Calendar, CheckSquare, Brain, Compass, Download, Plus } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAssessment: () => void;
  hasCustomPlan: boolean;
  onExportPlan: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAssessment,
  hasCustomPlan,
  onExportPlan
}) => {
  const navItems = [
    { id: 'overview', label: 'Life Plan', icon: Target },
    { id: 'routine', label: 'Daily Routine', icon: Calendar },
    { id: 'habits', label: 'Habit Tracker', icon: CheckSquare },
    { id: 'milestones', label: 'Growth Milestones', icon: Brain },
    { id: 'vision', label: 'Vision & Mindset', icon: Compass },
  ];

  return (
    <header className="sticky top-0 z-50 w-full pt-3 px-3 sm:px-6 lg:px-8 pointer-events-none">
      {/* Floating Island Liquid Glass Dock */}
      <div className="pointer-events-auto max-w-7xl mx-auto relative rounded-2xl sm:rounded-full bg-slate-950/45 backdrop-blur-2xl backdrop-saturate-150 border border-white/15 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.25)] transition-all duration-300 overflow-hidden">
        
        {/* Specular Edge Glow Refraction Line */}
        <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent pointer-events-none" />
        
        {/* Ambient Subtle Liquid Light Blooms */}
        <div className="absolute -top-12 left-1/3 w-60 h-24 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 right-1/3 w-60 h-24 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="px-4 sm:px-6 py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-4">
            
            {/* Left Brand Capsule */}
            <div 
              onClick={() => setActiveTab('overview')}
              className="flex items-center gap-3 cursor-pointer group shrink-0"
            >
              <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-white/15 via-indigo-500/20 to-purple-500/10 backdrop-blur-md border border-white/25 shadow-[0_4px_16px_rgba(79,70,229,0.25)] group-hover:border-white/40 group-hover:shadow-[0_6px_22px_rgba(79,70,229,0.45)] group-hover:scale-105 transition-all duration-300">
                <Sparkles className="w-5 h-5 text-indigo-300 group-hover:text-white transition-colors" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base sm:text-lg tracking-tight bg-gradient-to-r from-white via-indigo-100 to-purple-200 bg-clip-text text-transparent">
                  AI Life Planner
                </span>
              </div>
            </div>

            {/* Middle Nav Items (Desktop) */}
            <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)]">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-semibold shadow-[0_4px_14px_rgba(79,70,229,0.5),inset_0_1px_0_rgba(255,255,255,0.3)] border border-indigo-400/50'
                        : 'text-slate-300/80 hover:text-white hover:bg-white/10 border border-transparent'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-100' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Action Controls */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {hasCustomPlan && (
                <button
                  onClick={onExportPlan}
                  title="Export Plan Blueprint"
                  className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/15 text-slate-200 hover:text-white shadow-sm transition-all duration-200"
                >
                  <Download className="w-3.5 h-3.5 text-indigo-300" />
                  <span>Export</span>
                </button>
              )}

              <button
                onClick={onOpenAssessment}
                className="relative group overflow-hidden flex items-center gap-2 px-4 py-2 sm:py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-500 hover:from-indigo-500 hover:to-emerald-400 border border-white/20 shadow-[0_4px_20px_rgba(99,102,241,0.4)] hover:shadow-[0_6px_25px_rgba(99,102,241,0.6)] transition-all duration-300 active:scale-95"
              >
                <div className="absolute inset-x-0 top-0 h-[1px] bg-white/40 pointer-events-none" />
                <Plus className="w-4 h-4 text-white" />
                <span>New Plan</span>
              </button>
            </div>

          </div>
        </div>

        {/* Mobile/Tablet Tab Bar Bar inside Capsule */}
        <div className="lg:hidden flex items-center justify-between border-t border-white/10 px-3 py-2 overflow-x-auto gap-1 bg-slate-900/40 backdrop-blur-md">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-all ${
                  isActive 
                    ? 'bg-indigo-600/40 border border-indigo-400/40 text-indigo-100 font-semibold shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};

