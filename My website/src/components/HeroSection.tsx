import React from 'react';
import { Sparkles, Compass, Target, ArrowRight, Zap, Flame, Layers, ShieldCheck, ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  onStartAssessment: () => void;
  onExploreSample: () => void;
  onSelectPreset: (presetKey: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartAssessment,
  onExploreSample,
  onSelectPreset
}) => {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-white/10">
      {/* Background Mesh Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.07] pointer-events-none" />

      {/* Dynamic Luminous Gradient Background Shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-indigo-600/30 via-purple-600/20 to-emerald-500/20 rounded-full blur-[140px] pointer-events-none -z-0" />
      <div className="absolute -top-32 -left-32 w-[450px] h-[450px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-20 left-1/4 w-[600px] h-[300px] bg-cyan-500/15 rounded-full blur-[110px] pointer-events-none" />

      {/* Decorative Geometric Ring Glass Orbs */}
      <div className="hidden lg:block absolute top-16 left-12 w-32 h-32 rounded-full border border-white/10 bg-white/5 backdrop-blur-3xl shadow-2xl pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="hidden lg:block absolute bottom-12 right-12 w-40 h-40 rounded-full border border-indigo-500/20 bg-indigo-500/5 backdrop-blur-3xl shadow-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/80 backdrop-blur-xl border border-indigo-500/30 text-indigo-300 text-xs font-bold tracking-wide shadow-[0_0_20px_rgba(99,102,241,0.2)]">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>AI Life Strategy & Growth Optimization Engine</span>
          </div>

          {/* Main Large Bold Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08]">
            Architect Your Future with{' '}
            <span className="inline-block bg-gradient-to-r from-indigo-300 via-purple-300 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_10px_25px_rgba(99,102,241,0.4)]">
              Unshakable Focus
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-300/90 leading-relaxed font-normal max-w-2xl mx-auto">
            Transform ambiguous goals into precise 90-day blueprints, energy-optimized daily schedules, and self-sustaining habit loops tailored to your personal rhythm.
          </p>

          {/* Premium Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            
            {/* Primary Ultra-Premium CTA Button */}
            <button
              onClick={onStartAssessment}
              className="relative group overflow-hidden w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-500 hover:from-indigo-500 hover:to-emerald-400 border border-white/30 shadow-[0_10px_35px_rgba(79,70,229,0.5)] hover:shadow-[0_15px_45px_rgba(79,70,229,0.7)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              {/* Internal Sheen Reflection Animation */}
              <div className="absolute inset-0 w-1/2 h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out pointer-events-none" />
              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/50" />
              
              <Zap className="w-5 h-5 text-amber-300 animate-bounce" />
              <span className="tracking-wide">Build My Blueprint Now</span>
              <ArrowRight className="w-5 h-5 text-indigo-100 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Secondary Glass Explorer Button */}
            <button
              onClick={onExploreSample}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-sm sm:text-base bg-slate-900/80 hover:bg-slate-800/90 backdrop-blur-xl text-slate-200 hover:text-white border border-white/15 hover:border-white/30 shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Compass className="w-5 h-5 text-emerald-400" />
              <span>Explore Interactive Sample</span>
            </button>
          </div>

          {/* Presets Quick Profile Selector */}
          <div className="pt-8 border-t border-white/10 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Or load a pre-configured profile preset:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                onClick={() => onSelectPreset('tech_pro')}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900/80 hover:bg-indigo-950/90 backdrop-blur-md border border-white/10 hover:border-indigo-500/50 text-slate-300 hover:text-indigo-200 shadow-sm transition-all"
              >
                💻 Tech Lead & Side Venture
              </button>
              <button
                onClick={() => onSelectPreset('wellness')}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900/80 hover:bg-emerald-950/90 backdrop-blur-md border border-white/10 hover:border-emerald-500/50 text-slate-300 hover:text-emerald-200 shadow-sm transition-all"
              >
                🧘 Mindful Health & Vitality
              </button>
              <button
                onClick={() => onSelectPreset('entrepreneur')}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900/80 hover:bg-amber-950/90 backdrop-blur-md border border-white/10 hover:border-amber-500/50 text-slate-300 hover:text-amber-200 shadow-sm transition-all"
              >
                🚀 High-Growth Entrepreneur
              </button>
              <button
                onClick={() => onSelectPreset('student')}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900/80 hover:bg-purple-950/90 backdrop-blur-md border border-white/10 hover:border-purple-500/50 text-slate-300 hover:text-purple-200 shadow-sm transition-all"
              >
                📚 Student Focus & Mastery
              </button>
            </div>
          </div>

        </div>

        {/* Feature Value Cards in Glass Floating Grid */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-white/10 hover:border-indigo-500/40 shadow-xl transition-all hover:-translate-y-1 group">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">5 Growth Pillars</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">Career, Health, Mindset, Relationships & Lifestyle alignment.</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-white/10 hover:border-emerald-500/40 shadow-xl transition-all hover:-translate-y-1 group">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">Energy-Blocked Schedule</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">Time-blocked routines fitted to your peak performance window.</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-white/10 hover:border-amber-500/40 shadow-xl transition-all hover:-translate-y-1 group">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">Habit Streak Tracker</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">Weekly habit loops with trigger cues and reward anchors.</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-white/10 hover:border-teal-500/40 shadow-xl transition-all hover:-translate-y-1 group">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">AI Coach Consultation</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">Instant real-time routine strategy adjustments for busy days.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

