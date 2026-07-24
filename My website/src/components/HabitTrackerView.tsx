import React, { useState } from 'react';
import { HabitItem, PillarCategory } from '../types';
import { CheckSquare, Flame, Plus, Trash2, Check, Sparkles, Trophy, RotateCcw, AlertCircle } from 'lucide-react';

interface HabitTrackerViewProps {
  habits: HabitItem[];
  onToggleHabitDay: (habitId: string, dayIndex: number) => void;
  onAddHabit: (habit: Omit<HabitItem, 'id' | 'completedDays' | 'streak'>) => void;
  onDeleteHabit: (id: string) => void;
  onResetWeek: () => void;
}

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const HabitTrackerView: React.FC<HabitTrackerViewProps> = ({
  habits,
  onToggleHabitDay,
  onAddHabit,
  onDeleteHabit,
  onResetWeek
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newHabit, setNewHabit] = useState({
    name: '',
    frequency: 'Daily',
    timeOfDay: 'morning' as HabitItem['timeOfDay'],
    category: 'growth' as PillarCategory,
    cue: '',
    reward: ''
  });

  // Calculate stats
  const totalPossibleChecks = habits.length * 7;
  const completedChecks = habits.reduce(
    (acc, habit) => acc + habit.completedDays.filter(Boolean).length,
    0
  );
  const completionPercentage = totalPossibleChecks > 0
    ? Math.round((completedChecks / totalPossibleChecks) * 100)
    : 0;

  const totalStreakSum = habits.reduce((acc, h) => acc + h.streak, 0);

  const handleCreateHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabit.name) return;
    onAddHabit(newHabit);
    setNewHabit({
      name: '',
      frequency: 'Daily',
      timeOfDay: 'morning',
      category: 'growth',
      cue: '',
      reward: ''
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Banner & Weekly Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
              <CheckSquare className="w-4 h-4" />
              <span>Behavioral Loop Engine</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Weekly Habit Consistency Engine</h1>
            <p className="text-xs text-slate-400 mt-1">
              Build automatic atomic habits with clear environmental cues, rewards, and daily accountability.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-6">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Weekly Completion</span>
                <span className="text-2xl font-black text-emerald-400">{completionPercentage}%</span>
              </div>
              <div className="h-8 w-px bg-slate-800" />
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Active Streaks</span>
                <span className="text-2xl font-black text-amber-400 flex items-center gap-1">
                  <Flame className="w-5 h-5 fill-amber-400" />
                  <span>{totalStreakSum} days</span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onResetWeek}
                title="Reset week checks"
                className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors text-xs flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Week</span>
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-500/20 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Habit</span>
              </button>
            </div>
          </div>
        </div>

        {/* Consistency Gauge Widget */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full border-4 border-emerald-500/20 border-t-emerald-400 flex items-center justify-center mb-2">
            <Trophy className="w-8 h-8 text-emerald-400" />
          </div>
          <h3 className="font-bold text-sm text-white">Habit Momentum Score</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-xs">
            {completionPercentage > 75
              ? '⚡ Sensational momentum! You are building deep cognitive neural pathways.'
              : completionPercentage > 40
              ? '📈 Good steady progress. Maintain your daily anchor triggers.'
              : '🌱 Focus on checking off just 2 primary habits today to build momentum.'}
          </p>
        </div>
      </div>

      {/* Habits Grid / Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-300">Habit & Cue Structure</span>
          <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center w-full max-w-xs sm:max-w-md">
            {DAYS_OF_WEEK.map((day, idx) => (
              <span key={day} className="text-[10px] font-bold text-slate-400 uppercase">
                {day}
              </span>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-800">
          {habits.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              No habits set yet. Click "Add New Habit" to create your first habit tracker!
            </div>
          ) : (
            habits.map((habit) => (
              <div
                key={habit.id}
                className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-800/40 transition-colors"
              >
                {/* Habit Info */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-white">{habit.name}</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                      {habit.frequency}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-0.5">
                      <Flame className="w-3 h-3 fill-amber-400" />
                      <span>{habit.streak}d streak</span>
                    </span>
                  </div>

                  {(habit.cue || habit.reward) && (
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
                      {habit.cue && (
                        <span><strong className="text-slate-300">Cue:</strong> {habit.cue}</span>
                      )}
                      {habit.reward && (
                        <span><strong className="text-emerald-400">Reward:</strong> {habit.reward}</span>
                      )}
                    </div>
                  )}
                </div>

                {/* 7-Day Checkboxes */}
                <div className="flex items-center justify-between md:justify-end gap-3">
                  <div className="grid grid-cols-7 gap-1 sm:gap-2 w-full max-w-xs sm:max-w-md">
                    {habit.completedDays.map((isDone, dayIdx) => (
                      <button
                        key={dayIdx}
                        onClick={() => onToggleHabitDay(habit.id, dayIdx)}
                        className={`w-7 h-7 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center font-bold text-xs transition-all ${
                          isDone
                            ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20 scale-105'
                            : 'bg-slate-950 border border-slate-800 text-slate-600 hover:border-slate-600 hover:text-slate-400'
                        }`}
                      >
                        {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : DAYS_OF_WEEK[dayIdx][0]}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => onDeleteHabit(habit.id)}
                    title="Delete habit"
                    className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Habit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full space-y-4 text-slate-100">
            <h3 className="text-lg font-bold text-white">Create New Habit Loop</h3>

            <form onSubmit={handleCreateHabit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Habit Name</label>
                <input
                  type="text"
                  value={newHabit.name}
                  onChange={(e) => setNewHabit({ ...newHabit, name: e.target.value })}
                  placeholder="e.g. 15 Pages Non-fiction Reading"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Frequency</label>
                  <input
                    type="text"
                    value={newHabit.frequency}
                    onChange={(e) => setNewHabit({ ...newHabit, frequency: e.target.value })}
                    placeholder="e.g. Daily or Mon-Fri"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Time of Day</label>
                  <select
                    value={newHabit.timeOfDay}
                    onChange={(e) => setNewHabit({ ...newHabit, timeOfDay: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  >
                    <option value="morning">Morning</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="evening">Evening</option>
                    <option value="anytime">Anytime</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Environmental Cue / Trigger</label>
                <input
                  type="text"
                  value={newHabit.cue}
                  onChange={(e) => setNewHabit({ ...newHabit, cue: e.target.value })}
                  placeholder="e.g. Immediately after morning coffee"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Immediate Reward</label>
                <input
                  type="text"
                  value={newHabit.reward}
                  onChange={(e) => setNewHabit({ ...newHabit, reward: e.target.value })}
                  placeholder="e.g. 5 minute relaxed green tea break"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg font-bold bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  Save Habit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
