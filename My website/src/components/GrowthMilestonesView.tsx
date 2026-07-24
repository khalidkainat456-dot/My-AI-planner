import React, { useState } from 'react';
import { Milestone, PillarCategory } from '../types';
import { Brain, CheckCircle2, Clock, Circle, Plus, Trash2, Award, Sparkles } from 'lucide-react';

interface GrowthMilestonesViewProps {
  milestones: Milestone[];
  onToggleStatus: (id: string) => void;
  onAddMilestone: (milestone: Omit<Milestone, 'id'>) => void;
  onDeleteMilestone: (id: string) => void;
}

export const GrowthMilestonesView: React.FC<GrowthMilestonesViewProps> = ({
  milestones,
  onToggleStatus,
  onAddMilestone,
  onDeleteMilestone
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMilestone, setNewMilestone] = useState({
    title: '',
    timeframe: 'Week 4',
    category: 'growth' as PillarCategory,
    status: 'pending' as Milestone['status']
  });

  const filtered = milestones.filter((m) => {
    if (filterStatus === 'all') return true;
    return m.status === filterStatus;
  });

  const completedCount = milestones.filter((m) => m.status === 'completed').length;
  const inProgressCount = milestones.filter((m) => m.status === 'in_progress').length;
  const progressPct = milestones.length > 0 ? Math.round((completedCount / milestones.length) * 100) : 0;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMilestone.title) return;
    onAddMilestone(newMilestone);
    setNewMilestone({
      title: '',
      timeframe: 'Week 4',
      category: 'growth',
      status: 'pending'
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">
            <Brain className="w-4 h-4" />
            <span>Strategic Growth Milestones</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Target Execution & Milestone Tracker</h1>
          <p className="text-xs text-slate-400 mt-1">
            Quarterly and monthly checkpoints to ensure high-value personal and professional breakthroughs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px]">Progress</span>
              <span className="font-bold text-emerald-400">{completedCount} / {milestones.length} ({progressPct}%)</span>
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-600 hover:bg-amber-500 text-white shadow-md shadow-amber-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Milestone</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {[
          { id: 'all', label: 'All Milestones' },
          { id: 'in_progress', label: '⚡ In Progress' },
          { id: 'completed', label: '✅ Completed' },
          { id: 'pending', label: '⌛ Pending' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterStatus(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all ${
              filterStatus === tab.id
                ? 'bg-amber-600 border-amber-500 text-white'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Milestones Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full p-8 text-center bg-slate-900/50 border border-slate-800 rounded-2xl text-slate-400 text-xs">
            No milestones found for this filter.
          </div>
        ) : (
          filtered.map((m) => {
            const isDone = m.status === 'completed';
            const isInProgress = m.status === 'in_progress';

            return (
              <div
                key={m.id}
                className={`p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                  isDone
                    ? 'bg-slate-900/50 border-emerald-500/30 text-slate-300'
                    : isInProgress
                    ? 'bg-slate-900 border-indigo-500/50 shadow-md text-white'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-950 border border-slate-800 text-slate-400">
                      {m.timeframe}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-slate-400">
                      {m.category}
                    </span>
                  </div>

                  <h3 className={`font-semibold text-sm ${isDone ? 'line-through text-slate-400' : 'text-white'}`}>
                    {m.title}
                  </h3>

                  <div className="pt-1 flex items-center gap-2">
                    <button
                      onClick={() => onToggleStatus(m.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                        isDone
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : isInProgress
                          ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      {isDone ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Completed</span>
                        </>
                      ) : isInProgress ? (
                        <>
                          <Clock className="w-3.5 h-3.5 text-indigo-400" />
                          <span>In Progress (Click to Complete)</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5 text-slate-400" />
                          <span>Pending (Click to Start)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => onDeleteMilestone(m.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Add Milestone Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full space-y-4 text-slate-100">
            <h3 className="text-lg font-bold text-white">Add Growth Milestone</h3>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Milestone Objective</label>
                <input
                  type="text"
                  value={newMilestone.title}
                  onChange={(e) => setNewMilestone({ ...newMilestone, title: e.target.value })}
                  placeholder="e.g. Deploy Side Project Beta to initial 15 users"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Timeframe</label>
                  <input
                    type="text"
                    value={newMilestone.timeframe}
                    onChange={(e) => setNewMilestone({ ...newMilestone, timeframe: e.target.value })}
                    placeholder="e.g. Week 4 or Month 2"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Pillar Category</label>
                  <select
                    value={newMilestone.category}
                    onChange={(e) => setNewMilestone({ ...newMilestone, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  >
                    <option value="career">Career</option>
                    <option value="health">Health</option>
                    <option value="growth">Growth</option>
                    <option value="relationships">Relationships</option>
                    <option value="lifestyle">Lifestyle</option>
                  </select>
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
                  className="px-4 py-1.5 rounded-lg font-bold bg-amber-600 hover:bg-amber-500 text-white"
                >
                  Save Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
