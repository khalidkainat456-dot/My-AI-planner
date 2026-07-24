import React from 'react';
import { Sparkles, Heart, Compass, Target } from 'lucide-react';

interface FooterProps {
  onOpenAssessment: () => void;
  onResetToSample: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAssessment, onResetToSample }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 py-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-base text-white">AI Life Planner</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Empowering human potential through structured 90-day blueprints, adaptive daily schedules, and habit loop tracking.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              onClick={onOpenAssessment}
              className="text-slate-300 hover:text-white font-medium underline underline-offset-4"
            >
              Generate New Blueprint
            </button>
            <span className="text-slate-700">•</span>
            <button
              onClick={onResetToSample}
              className="text-slate-300 hover:text-white font-medium underline underline-offset-4"
            >
              Load Sample Blueprint
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} AI Life Planner. All local plans persisted in browser state.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Designed with directional purpose & focus</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
