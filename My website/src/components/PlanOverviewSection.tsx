import React from 'react';
import { LifePlan, GoalPillar, PillarCategory } from '../types';
import { Target, Sparkles, Quote, Briefcase, Dumbbell, BookOpen, Heart, Compass, CheckCircle2, Sliders, ArrowUpRight, Flame } from 'lucide-react';

interface PlanOverviewSectionProps {
  plan: LifePlan;
  onUpdatePillarLevel?: (pillarId: string, level: number) => void;
  onJumpToRoutine: () => void;
  onJumpToHabits: () => void;
}

const getPillarIcon = (category: PillarCategory) => {
  switch (category) {
    case 'career': return Briefcase;
    case 'health': return Dumbbell;
    case 'growth': return BookOpen;
    case 'relationships': return Heart;
    case 'lifestyle': return Compass;
    default: return Target;
  }
};

const getPillarBadgeColor = (category: PillarCategory) => {
  switch (category) {
    case 'career': return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
    case 'health': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case 'growth': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case 'relationships': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    case 'lifestyle': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
};

export const PlanOverviewSection: React.FC<PlanOverviewSectionProps> = ({
  plan,
  onUpdatePillarLevel,
  onJumpToRoutine,
  onJumpToHabits
}) => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Executive Summary Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 border border-slate-800 p-6 sm:p-8 text-slate-100 shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Active Life Strategy
              </span>
              <span className="text-xs text-slate-400">
                Generated {new Date(plan.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {plan.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {plan.executiveSummary}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              onClick={onJumpToRoutine}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20 transition-all"
            >
              <span>View Daily Schedule</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={onJumpToHabits}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
            >
              <Flame className="w-4 h-4 text-amber-400" />
              <span>Track Daily Habits</span>
            </button>
          </div>
        </div>

        {/* Personal Philosophy Quote Card */}
        {plan.personalPhilosophy && (
          <div className="mt-6 p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-3">
            <Quote className="w-6 h-6 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider block mb-0.5">
                Core Mindset Anchor
              </span>
              <p className="text-xs sm:text-sm italic text-slate-200">
                "{plan.personalPhilosophy}"
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Focus Pillars Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-400" />
              <span>Core Life Focus Pillars</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Target visions, key objectives, and tactical action steps for your priority areas.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plan.topFocusPillars.map((pillar) => {
            const Icon = getPillarIcon(pillar.category);
            const badgeClass = getPillarBadgeColor(pillar.category);

            return (
              <div
                key={pillar.id}
                className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 space-y-4 flex flex-col justify-between transition-all"
              >
                <div>
                  {/* Pillar Header */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-xl border ${badgeClass}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-white">{pillar.name}</h3>
                        <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
                          {pillar.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Target Vision */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 mb-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      Target Vision
                    </span>
                    <p className="text-xs text-slate-200 leading-snug">
                      {pillar.targetVision}
                    </p>
                  </div>

                  {/* Level Progress Meter */}
                  <div className="space-y-1.5 mb-4">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                        <Sliders className="w-3 h-3 text-indigo-400" />
                        <span>Current Mastery Level</span>
                      </span>
                      <span className="text-indigo-400 font-bold">{pillar.currentLevel} / 10</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      value={pillar.currentLevel}
                      onChange={(e) => onUpdatePillarLevel && onUpdatePillarLevel(pillar.id, parseInt(e.target.value))}
                      className="w-full accent-indigo-500 bg-slate-950 cursor-pointer"
                    />
                  </div>

                  {/* Key Objectives */}
                  <div className="space-y-2 mb-4">
                    <span className="text-xs font-semibold text-slate-300 block">
                      Key Objectives:
                    </span>
                    <ul className="space-y-1.5">
                      {pillar.keyObjectives.map((obj, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Items */}
                  <div className="space-y-2 pt-3 border-t border-slate-800">
                    <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider text-[10px]">
                      Tactical Action Steps:
                    </span>
                    <ul className="space-y-1">
                      {pillar.actionItems.map((act, i) => (
                        <li key={i} className="text-[11px] text-slate-400 flex items-start gap-1.5">
                          <span className="text-indigo-400 font-bold">•</span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mindset Advice Cards */}
      {plan.mindsetAdvice && plan.mindsetAdvice.length > 0 && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-white">AI Life Coach Strategic Principles</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plan.mindsetAdvice.map((advice, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2"
              >
                <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-xs border border-amber-500/20">
                  {idx + 1}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {advice}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
