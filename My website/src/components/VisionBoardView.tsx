import React, { useState, useEffect } from 'react';
import { LifePlan } from '../types';
import { Compass, Sparkles, Feather, Heart, Flame, Shield, Sun, Quote, Save, Check } from 'lucide-react';

interface VisionBoardViewProps {
  plan: LifePlan;
}

const AFFIRMATIONS = [
  "I am the architect of my habits; small daily choices shape my future.",
  "Focus is my superpower. What I give attention to grows.",
  "Energy management fuels sustainable high performance.",
  "Consistency over perfection. Direction over velocity.",
  "I protect my peace, my focus, and my morning deep work hours."
];

export const VisionBoardView: React.FC<VisionBoardViewProps> = ({ plan }) => {
  const [journalNote, setJournalNote] = useState<string>(() => {
    return localStorage.getItem('ai_life_planner_reflection') || '';
  });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveReflection = () => {
    localStorage.setItem('ai_life_planner_reflection', journalNote);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 uppercase tracking-wider mb-1">
          <Compass className="w-4 h-4" />
          <span>Mindset & Vision Board</span>
        </div>
        <h1 className="text-2xl font-bold text-white">Vision, Identity & Reflections</h1>
        <p className="text-xs text-slate-400 mt-1">
          Align your daily execution with your long-term identity and overarching life philosophy.
        </p>
      </div>

      {/* Core Personal Philosophy Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-900/50 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 shrink-0">
            <Quote className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider block">
              Personal Core Philosophy
            </span>
            <p className="text-lg sm:text-xl font-medium italic text-purple-100 leading-relaxed">
              "{plan.personalPhilosophy || 'Small daily actions build extraordinary quarterly transformations.'}"
            </p>
          </div>
        </div>
      </div>

      {/* Affirmations Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span>Core Mindset Affirmations</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {AFFIRMATIONS.map((aff, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 space-y-2 transition-all flex flex-col justify-between"
            >
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                Identity Anchor #{idx + 1}
              </span>
              <p className="text-xs text-slate-200 font-medium leading-relaxed">
                "{aff}"
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Pillars Vision Canvas */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Sun className="w-5 h-5 text-emerald-400" />
          <span>Pillar Visions Canvas</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plan.topFocusPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">{pillar.name}</span>
                <span className="text-[10px] uppercase font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                  Level {pillar.currentLevel}/10
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic">
                "{pillar.targetVision}"
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Reflection Journal Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Feather className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold text-white">Personal Growth Journal & Weekly Reflections</h2>
          </div>
          {savedSuccess && (
            <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-semibold">
              <Check className="w-4 h-4" />
              Saved!
            </span>
          )}
        </div>

        <textarea
          rows={5}
          value={journalNote}
          onChange={(e) => setJournalNote(e.target.value)}
          placeholder="Jot down weekly reflections, wins, friction points, or gratitude notes here... (auto-saved locally)"
          className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 leading-relaxed"
        />

        <div className="flex justify-end">
          <button
            onClick={handleSaveReflection}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save Reflections</span>
          </button>
        </div>
      </div>
    </div>
  );
};
