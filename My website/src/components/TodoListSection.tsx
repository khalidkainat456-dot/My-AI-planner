import React, { useState, useEffect } from 'react';
import { CheckSquare, Plus, Trash2, CheckCircle2, Circle, Sparkles, Filter, ListTodo, Flame } from 'lucide-react';

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  priority?: 'high' | 'medium' | 'low';
  category?: string;
}

const DEFAULT_TODOS: TodoItem[] = [
  { id: 'todo-1', text: 'Execute 45-min Morning Deep Focus Sprint', completed: false, priority: 'high', category: 'Focus' },
  { id: 'todo-2', text: 'Review 90-day quarterly milestone targets', completed: true, priority: 'medium', category: 'Strategy' },
  { id: 'todo-3', text: '30-minute physical mobility or workout', completed: false, priority: 'high', category: 'Health' },
  { id: 'todo-4', text: 'Drink 2L hydration and step outside for sunlight', completed: false, priority: 'low', category: 'Wellness' },
  { id: 'todo-5', text: 'Log evening reflection and habit loop notes', completed: false, priority: 'medium', category: 'Mindset' },
];

export const TodoListSection: React.FC = () => {
  const [todos, setTodos] = useState<TodoItem[]>(() => {
    try {
      const saved = localStorage.getItem('ai_life_planner_todos');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load todos from localStorage:', e);
    }
    return DEFAULT_TODOS;
  });

  const [newText, setNewText] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [category, setCategory] = useState('Daily');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  useEffect(() => {
    try {
      localStorage.setItem('ai_life_planner_todos', JSON.stringify(todos));
    } catch (e) {
      console.error('Failed to save todos:', e);
    }
  }, [todos]);

  const handleToggle = (id: string) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;

    const newItem: TodoItem = {
      id: 'todo-' + Date.now(),
      text: newText.trim(),
      completed: false,
      priority,
      category: category.trim() || 'Daily',
    };

    setTodos((prev) => [newItem, ...prev]);
    setNewText('');
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos((prev) => prev.filter((item) => !item.completed));
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const progressPercent = todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;

  const filteredTodos = todos.filter((item) => {
    if (filter === 'active') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true;
  });

  return (
    <section className="relative bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 border-b border-white/10">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header & Progress Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/60 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-wider">
              <ListTodo className="w-4 h-4" />
              <span>Daily Action Checklist</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <span>Today's Focus & To-Do List</span>
            </h2>
            <p className="text-xs text-slate-400">
              Check off your daily high-priority action items to maintain execution momentum.
            </p>
          </div>

          {/* Completion Meter */}
          <div className="sm:text-right shrink-0 bg-slate-950/60 p-3.5 rounded-2xl border border-white/10 min-w-[180px]">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-1.5">
              <span>Progress</span>
              <span className="text-indigo-400">{completedCount} of {todos.length} done</span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 via-indigo-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-[10px] font-semibold text-slate-400 mt-1 block">
              {progressPercent}% Completed
            </span>
          </div>
        </div>

        {/* Add Task Input Form */}
        <form onSubmit={handleAddTodo} className="bg-slate-900/80 backdrop-blur-md border border-white/10 p-3 sm:p-4 rounded-2xl shadow-lg flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <input
              type="text"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="Add a new task or focus action item..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as 'high' | 'medium' | 'low')}
              className="px-3 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
            >
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Normal</option>
            </select>

            <button
              type="submit"
              disabled={!newText.trim()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white disabled:opacity-40 transition-all shadow-md shadow-indigo-500/20 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Task</span>
            </button>
          </div>
        </form>

        {/* Filters & Actions Bar */}
        <div className="flex items-center justify-between flex-wrap gap-3 px-1 text-xs text-slate-400">
          <div className="flex items-center gap-1.5 bg-slate-900/60 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-lg transition-colors font-medium ${
                filter === 'all' ? 'bg-indigo-600 text-white font-semibold' : 'hover:text-slate-200'
              }`}
            >
              All ({todos.length})
            </button>
            <button
              onClick={() => setFilter('active')}
              className={`px-3 py-1 rounded-lg transition-colors font-medium ${
                filter === 'active' ? 'bg-indigo-600 text-white font-semibold' : 'hover:text-slate-200'
              }`}
            >
              Active ({todos.filter((t) => !t.completed).length})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-3 py-1 rounded-lg transition-colors font-medium ${
                filter === 'completed' ? 'bg-indigo-600 text-white font-semibold' : 'hover:text-slate-200'
              }`}
            >
              Completed ({completedCount})
            </button>
          </div>

          {completedCount > 0 && (
            <button
              onClick={handleClearCompleted}
              className="text-xs text-slate-400 hover:text-rose-400 transition-colors underline underline-offset-4"
            >
              Clear Completed ({completedCount})
            </button>
          )}
        </div>

        {/* To-Do Items List */}
        <div className="space-y-2.5">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-12 bg-slate-900/30 rounded-2xl border border-dashed border-white/10">
              <CheckSquare className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-400">No tasks found in this view.</p>
              <p className="text-xs text-slate-500 mt-1">Add a task above to keep track of your daily wins!</p>
            </div>
          ) : (
            filteredTodos.map((item) => (
              <div
                key={item.id}
                onClick={() => handleToggle(item.id)}
                className={`group flex items-center justify-between p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  item.completed
                    ? 'bg-slate-900/30 border-white/5 opacity-60'
                    : 'bg-slate-900/70 border-white/10 hover:border-indigo-500/40 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  {/* Checkbox Icon */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggle(item.id);
                    }}
                    className="shrink-0 text-slate-400 hover:text-indigo-400 transition-colors"
                  >
                    {item.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                    )}
                  </button>

                  {/* Task Text & Badges */}
                  <div className="min-w-0 flex-1 space-y-1">
                    <span
                      className={`text-sm font-medium block leading-snug transition-all ${
                        item.completed ? 'line-through text-slate-500' : 'text-slate-100'
                      }`}
                    >
                      {item.text}
                    </span>

                    <div className="flex items-center gap-2 text-[10px]">
                      {item.priority === 'high' && (
                        <span className="px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/20 font-semibold">
                          High Priority
                        </span>
                      )}
                      {item.priority === 'medium' && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold">
                          Medium Priority
                        </span>
                      )}
                      {item.category && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700">
                          {item.category}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Delete button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(item.id);
                  }}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 opacity-0 group-hover:opacity-100 transition-all ml-2 shrink-0"
                  title="Delete Task"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
};
