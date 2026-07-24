import React, { useState } from 'react';
import { RoutineBlock } from '../types';
import { Calendar, Clock, Sun, Sunrise, Sunset, Moon, Sparkles, Plus, Trash2, CheckCircle2, Zap } from 'lucide-react';

interface RoutineScheduleViewProps {
  routine: RoutineBlock[];
  onAddBlock: (block: Omit<RoutineBlock, 'id'>) => void;
  onDeleteBlock: (id: string) => void;
}

const getCategoryBadge = (category: RoutineBlock['category']) => {
  switch (category) {
    case 'morning':
      return { label: 'Morning Ritual', icon: Sunrise, bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20' };
    case 'deep_work':
      return { label: 'Deep Work', icon: Zap, bg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' };
    case 'wellness':
      return { label: 'Wellness & Energy', icon: Sun, bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' };
    case 'evening':
      return { label: 'Evening Wind-down', icon: Sunset, bg: 'bg-purple-500/10 text-purple-400 border-purple-500/20' };
    case 'growth':
      return { label: 'Personal Growth', icon: Sparkles, bg: 'bg-teal-500/10 text-teal-400 border-teal-500/20' };
    default:
      return { label: 'Activity', icon: Clock, bg: 'bg-slate-500/10 text-slate-400 border-slate-500/20' };
  }
};

export const RoutineScheduleView: React.FC<RoutineScheduleViewProps> = ({
  routine,
  onAddBlock,
  onDeleteBlock
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBlock, setNewBlock] = useState({
    time: '08:00 AM - 09:00 AM',
    title: '',
    description: '',
    category: 'deep_work' as RoutineBlock['category'],
    durationMinutes: 60
  });

  const filteredRoutine = routine.filter((item) => {
    if (filterCategory === 'all') return true;
    return item.category === filterCategory;
  });

  const totalMinutes = routine.reduce((acc, curr) => acc + curr.durationMinutes, 0);
  const totalHours = (totalMinutes / 60).toFixed(1);

  const handleCreateBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlock.title) return;
    onAddBlock(newBlock);
    setNewBlock({
      time: '08:00 AM - 09:00 AM',
      title: '',
      description: '',
      category: 'deep_work',
      durationMinutes: 60
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">
            <Calendar className="w-4 h-4" />
            <span>Optimal Energy Rhythm Schedule</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Ideal Time-Blocked Routine</h1>
          <p className="text-xs text-slate-400 mt-1">
            Structured daily flow designed to protect deep focus windows and enforce restorative breaks.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            <span className="text-slate-400">Total Structured Time: </span>
            <span className="font-bold text-indigo-400">{totalHours} hrs/day</span>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Time Block</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {[
          { id: 'all', label: 'All Timeblocks' },
          { id: 'morning', label: '🌅 Morning' },
          { id: 'deep_work', label: '⚡ Deep Work' },
          { id: 'wellness', label: '🌱 Wellness & Reset' },
          { id: 'evening', label: '🌙 Evening' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterCategory(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap border transition-all ${
              filterCategory === tab.id
                ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Schedule Timeline Grid */}
      <div className="space-y-4">
        {filteredRoutine.length === 0 ? (
          <div className="p-8 text-center bg-slate-900/50 border border-slate-800 rounded-2xl">
            <p className="text-sm text-slate-400">No time blocks found for this category.</p>
          </div>
        ) : (
          filteredRoutine.map((block) => {
            const cat = getCategoryBadge(block.category);
            const Icon = cat.icon;

            return (
              <div
                key={block.id}
                className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="flex items-start gap-4">
                  {/* Time Badge */}
                  <div className="shrink-0 w-32 p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-center">
                    <span className="text-xs font-bold text-indigo-300 block">
                      {block.time}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
                      {block.durationMinutes} mins
                    </span>
                  </div>

                  {/* Block Content */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-white">{block.title}</h3>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${cat.bg}`}>
                        <Icon className="w-3 h-3" />
                        <span>{cat.label}</span>
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {block.description}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 self-end md:self-center">
                  <button
                    onClick={() => onDeleteBlock(block.id)}
                    title="Delete block"
                    className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal to Add Custom Time Block */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full space-y-4 text-slate-100">
            <h3 className="text-lg font-bold text-white">Add Custom Time Block</h3>

            <form onSubmit={handleCreateBlock} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Time Window (e.g. 08:00 AM - 09:00 AM)</label>
                <input
                  type="text"
                  value={newBlock.time}
                  onChange={(e) => setNewBlock({ ...newBlock, time: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Block Title</label>
                <input
                  type="text"
                  value={newBlock.title}
                  onChange={(e) => setNewBlock({ ...newBlock, title: e.target.value })}
                  placeholder="e.g. Morning Focus Sprint"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newBlock.description}
                  onChange={(e) => setNewBlock({ ...newBlock, description: e.target.value })}
                  placeholder="Details & rules for this focus window"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Category</label>
                  <select
                    value={newBlock.category}
                    onChange={(e) => setNewBlock({ ...newBlock, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  >
                    <option value="morning">Morning Ritual</option>
                    <option value="deep_work">Deep Work</option>
                    <option value="wellness">Wellness</option>
                    <option value="evening">Evening</option>
                    <option value="growth">Growth</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Duration (Minutes)</label>
                  <input
                    type="number"
                    value={newBlock.durationMinutes}
                    onChange={(e) => setNewBlock({ ...newBlock, durationMinutes: parseInt(e.target.value) || 30 })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  />
                </div>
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
                  className="px-4 py-1.5 rounded-lg font-bold bg-indigo-600 hover:bg-indigo-500 text-white"
                >
                  Add Block
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
