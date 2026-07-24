import React, { useState } from 'react';
import { AssessmentFormData, PillarCategory } from '../types';
import { Sparkles, Check, Target, Clock, Zap, ShieldAlert, Heart, Briefcase, Dumbbell, BookOpen, Compass, X, RefreshCw } from 'lucide-react';

interface AssessmentFormProps {
  initialData?: Partial<AssessmentFormData>;
  onSubmit: (formData: AssessmentFormData) => void;
  onClose?: () => void;
  isLoading: boolean;
}

const PILLAR_OPTIONS: { id: PillarCategory; label: string; icon: React.FC<{ className?: string }>; description: string }[] = [
  { id: 'career', label: 'Career & Ventures', icon: Briefcase, description: 'Work performance, side business, skills, income goals' },
  { id: 'health', label: 'Physical & Mental Health', icon: Dumbbell, description: 'Sleep quality, exercise, nutrition, energy management' },
  { id: 'growth', label: 'Mindset & Learning', icon: BookOpen, description: 'Reading, focus discipline, emotional intelligence' },
  { id: 'relationships', label: 'Relationships & Family', icon: Heart, description: 'Deep connections, family time, community' },
  { id: 'lifestyle', label: 'Lifestyle & Hobbies', icon: Compass, description: 'Creative side, travel, environment, fun' },
];

const OBSTACLE_OPTIONS = [
  'Procrastination & context switching',
  'Irregular sleep or low energy',
  'Overwhelmed by too many goals',
  'Lack of daily routine structure',
  'Difficulty staying consistent',
  'Burnout and work-life imbalance'
];

export const AssessmentForm: React.FC<AssessmentFormProps> = ({
  initialData,
  onSubmit,
  onClose,
  isLoading
}) => {
  const [formData, setFormData] = useState<AssessmentFormData>({
    selectedPillars: initialData?.selectedPillars || ['career', 'health', 'growth'],
    primaryGoals: initialData?.primaryGoals || 'Launch my project MVP and establish a solid morning deep work routine.',
    biggestObstacles: initialData?.biggestObstacles || ['Procrastination & context switching'],
    timeframe: initialData?.timeframe || '90_days',
    energyRhythm: initialData?.energyRhythm || 'early_bird',
    availableHoursPerDay: initialData?.availableHoursPerDay || 2,
    coachingTone: initialData?.coachingTone || 'structured',
    customDetails: initialData?.customDetails || ''
  });

  const togglePillar = (pillar: PillarCategory) => {
    setFormData((prev) => {
      const exists = prev.selectedPillars.includes(pillar);
      if (exists) {
        if (prev.selectedPillars.length === 1) return prev; // Keep at least one
        return { ...prev, selectedPillars: prev.selectedPillars.filter((p) => p !== pillar) };
      } else {
        return { ...prev, selectedPillars: [...prev.selectedPillars, pillar] };
      }
    });
  };

  const toggleObstacle = (obstacle: string) => {
    setFormData((prev) => {
      const exists = prev.biggestObstacles.includes(obstacle);
      if (exists) {
        return { ...prev, biggestObstacles: prev.biggestObstacles.filter((o) => o !== obstacle) };
      } else {
        return { ...prev, biggestObstacles: [...prev.biggestObstacles, obstacle] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const loadPreset = (presetType: 'tech' | 'wellness' | 'entrepreneur' | 'student') => {
    if (presetType === 'tech') {
      setFormData({
        selectedPillars: ['career', 'health', 'growth'],
        primaryGoals: 'Ship side-project MVP in 60 days while keeping high energy at my tech job.',
        biggestObstacles: ['Procrastination & context switching', 'Irregular sleep or low energy'],
        timeframe: '90_days',
        energyRhythm: 'early_bird',
        availableHoursPerDay: 2,
        coachingTone: 'structured',
        customDetails: 'Need a disciplined 7:00 AM morning deep work window before official work starts.'
      });
    } else if (presetType === 'wellness') {
      setFormData({
        selectedPillars: ['health', 'lifestyle', 'growth'],
        primaryGoals: 'Achieve deep restful sleep, daily physical exercise, and 20 mins of daily mindfulness.',
        biggestObstacles: ['Irregular sleep or low energy', 'Difficulty staying consistent'],
        timeframe: '90_days',
        energyRhythm: 'balanced',
        availableHoursPerDay: 1.5,
        coachingTone: 'encouraging',
        customDetails: 'Focus on stress reduction, healthy meal prep, and consistent 10 PM sleep wind-down.'
      });
    } else if (presetType === 'entrepreneur') {
      setFormData({
        selectedPillars: ['career', 'growth', 'relationships'],
        primaryGoals: 'Scale revenue, optimize daily executive focus, and prevent burnout.',
        biggestObstacles: ['Overwhelmed by too many goals', 'Burnout and work-life imbalance'],
        timeframe: '90_days',
        energyRhythm: 'early_bird',
        availableHoursPerDay: 3,
        coachingTone: 'direct',
        customDetails: 'Require strict delegation strategies, priority timeblocks, and zero-distraction focus sprints.'
      });
    } else if (presetType === 'student') {
      setFormData({
        selectedPillars: ['growth', 'health', 'career'],
        primaryGoals: 'Master exam preparation, build study focus, and build healthy gym routine.',
        biggestObstacles: ['Procrastination & context switching', 'Lack of daily routine structure'],
        timeframe: '30_days',
        energyRhythm: 'balanced',
        availableHoursPerDay: 2,
        coachingTone: 'structured',
        customDetails: 'Prepare for upcoming finals while building 4x weekly exercise habits.'
      });
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-slate-100 max-w-4xl mx-auto relative overflow-hidden">
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin mb-6" />
          <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm mb-2">
            <Sparkles className="w-4 h-4 animate-bounce" />
            <span>AI Life Strategist Generating Plan...</span>
          </div>
          <h3 className="text-xl font-bold text-white max-w-md">
            Synthesizing your energy rhythm, goals, and daily timeblocks
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mt-3 animate-pulse">
            Configuring pillar objectives, weekly habit cues, and custom mindset advice...
          </p>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">
            <Target className="w-4 h-4" />
            <span>AI Life Strategy Assessment</span>
          </div>
          <h2 className="text-2xl font-bold text-white">Create Your Personalized Life Plan</h2>
          <p className="text-xs text-slate-400 mt-1">
            Fill in your focus areas and preferences below. AI will construct your tailored 90-day roadmap.
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Preset Fast Selector */}
      <div className="mt-4 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs font-medium text-slate-300">Quick Auto-Fill Presets:</span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => loadPreset('tech')}
            className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-800 hover:bg-indigo-900/60 text-slate-300 hover:text-indigo-300 border border-slate-700 transition-colors"
          >
            💻 Tech Side-Venture
          </button>
          <button
            type="button"
            onClick={() => loadPreset('wellness')}
            className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-800 hover:bg-emerald-900/60 text-slate-300 hover:text-emerald-300 border border-slate-700 transition-colors"
          >
            🧘 Health & Vitality
          </button>
          <button
            type="button"
            onClick={() => loadPreset('entrepreneur')}
            className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-800 hover:bg-amber-900/60 text-slate-300 hover:text-amber-300 border border-slate-700 transition-colors"
          >
            🚀 Entrepreneur
          </button>
          <button
            type="button"
            onClick={() => loadPreset('student')}
            className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-800 hover:bg-purple-900/60 text-slate-300 hover:text-purple-300 border border-slate-700 transition-colors"
          >
            📚 Student Focus
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-8">
        {/* Step 1: Select Focus Pillars */}
        <div>
          <label className="block text-sm font-semibold text-white mb-3">
            1. Select Your Top Core Life Pillars (Choose 1 to 4):
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PILLAR_OPTIONS.map((pillar) => {
              const Icon = pillar.icon;
              const isSelected = formData.selectedPillars.includes(pillar.id);
              return (
                <div
                  key={pillar.id}
                  onClick={() => togglePillar(pillar.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-indigo-950/80 border-indigo-500 shadow-md shadow-indigo-500/10 text-white'
                      : 'bg-slate-800/40 border-slate-800 text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-400'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-xs text-white">{pillar.label}</span>
                    </div>
                    {isSelected && (
                      <div className="w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center text-white">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-tight">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: Primary Goals & Ambitions */}
        <div>
          <label className="block text-sm font-semibold text-white mb-2">
            2. Primary Goals & Vision (What do you want to achieve?):
          </label>
          <textarea
            rows={3}
            value={formData.primaryGoals}
            onChange={(e) => setFormData({ ...formData, primaryGoals: e.target.value })}
            placeholder="e.g. Build consistent deep focus habits, launch my side business, exercise 4x weekly, improve sleep."
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            required
          />
        </div>

        {/* Step 3: Biggest Obstacles */}
        <div>
          <label className="block text-sm font-semibold text-white mb-3">
            3. Biggest Obstacles or Pain Points (Select all that apply):
          </label>
          <div className="flex flex-wrap gap-2">
            {OBSTACLE_OPTIONS.map((obstacle) => {
              const isSelected = formData.biggestObstacles.includes(obstacle);
              return (
                <button
                  type="button"
                  key={obstacle}
                  onClick={() => toggleObstacle(obstacle)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    isSelected
                      ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
                      : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {obstacle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 4: Energy Rhythm & Hours */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              4. Peak Energy Rhythm:
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'early_bird', label: '🌅 Early Bird', desc: 'Peak focus in morning' },
                { id: 'night_owl', label: '🌙 Night Owl', desc: 'Peak focus in evening' },
                { id: 'balanced', label: '⚡ Balanced', desc: 'Consistent energy throughout' },
                { id: 'flexible', label: '🔄 Flexible', desc: 'Varies daily' },
              ].map((rhythm) => (
                <button
                  type="button"
                  key={rhythm.id}
                  onClick={() => setFormData({ ...formData, energyRhythm: rhythm.id as any })}
                  className={`p-2.5 rounded-xl text-left border transition-all ${
                    formData.energyRhythm === rhythm.id
                      ? 'bg-indigo-950 border-indigo-500 text-white'
                      : 'bg-slate-800/40 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <div className="font-medium text-xs text-white">{rhythm.label}</div>
                  <div className="text-[10px] text-slate-400">{rhythm.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-white">
                Daily Focus Hours Allocation:
              </label>
              <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                {formData.availableHoursPerDay} {formData.availableHoursPerDay === 1 ? 'hour' : 'hours'} / day
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              step={0.5}
              value={formData.availableHoursPerDay}
              onChange={(e) => setFormData({ ...formData, availableHoursPerDay: parseFloat(e.target.value) })}
              className="w-full accent-indigo-500 bg-slate-950 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>1 hr (Light)</span>
              <span>2.5 hrs (Balanced)</span>
              <span>6 hrs (Sprint)</span>
            </div>

            {/* Timeframe selector */}
            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Target Timeframe:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: '30_days', label: '30 Days' },
                  { id: '90_days', label: '90 Days' },
                  { id: '1_year', label: '1 Year' },
                ].map((tf) => (
                  <button
                    type="button"
                    key={tf.id}
                    onClick={() => setFormData({ ...formData, timeframe: tf.id as any })}
                    className={`py-1.5 text-xs font-medium rounded-lg border transition-all ${
                      formData.timeframe === tf.id
                        ? 'bg-emerald-950 border-emerald-500 text-emerald-300'
                        : 'bg-slate-800/40 border-slate-800 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    {tf.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Step 5: Coaching Tone & Custom Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Preferred Coaching Tone:
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'structured', label: '🎯 Structured & Disciplined' },
                { id: 'encouraging', label: '🌱 Gentle & Encouraging' },
                { id: 'direct', label: '⚡ Direct & Action-Focused' },
                { id: 'holistic', label: '☯️ Mindful & Holistic' },
              ].map((tone) => (
                <button
                  type="button"
                  key={tone.id}
                  onClick={() => setFormData({ ...formData, coachingTone: tone.id as any })}
                  className={`p-2 rounded-lg text-xs font-medium border text-left transition-all ${
                    formData.coachingTone === tone.id
                      ? 'bg-indigo-900/60 border-indigo-500 text-white'
                      : 'bg-slate-800/40 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {tone.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Additional Context (Optional):
            </label>
            <input
              type="text"
              value={formData.customDetails}
              onChange={(e) => setFormData({ ...formData, customDetails: e.target.value })}
              placeholder="e.g. Travel frequently, work from home, or morning workout preferences"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Submit CTA */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-indigo-500 via-indigo-600 to-emerald-500 hover:from-indigo-600 hover:to-emerald-600 text-white shadow-lg shadow-indigo-500/25 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate My Life Plan</span>
          </button>
        </div>
      </form>
    </div>
  );
};
