import React, { useState, useEffect } from 'react';
import { LifePlan, AssessmentFormData, HabitItem, RoutineBlock, Milestone } from './types';
import { SAMPLE_LIFE_PLAN, SAMPLE_ASSESSMENT_FORM } from './data/samplePlan';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TodoListSection } from './components/TodoListSection';
import { AssessmentForm } from './components/AssessmentForm';
import { PlanOverviewSection } from './components/PlanOverviewSection';
import { RoutineScheduleView } from './components/RoutineScheduleView';
import { HabitTrackerView } from './components/HabitTrackerView';
import { GrowthMilestonesView } from './components/GrowthMilestonesView';
import { VisionBoardView } from './components/VisionBoardView';
import { AICoachChat } from './components/AICoachChat';
import { Footer } from './components/Footer';

export default function App() {
  const [plan, setPlan] = useState<LifePlan>(() => {
    try {
      const saved = localStorage.getItem('ai_life_planner_active_plan');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load saved plan:', e);
    }
    return SAMPLE_LIFE_PLAN;
  });

  const [activeTab, setActiveTab] = useState<string>('overview');
  const [showAssessmentModal, setShowAssessmentModal] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [formInitialPreset, setFormInitialPreset] = useState<Partial<AssessmentFormData> | undefined>(undefined);

  // Auto save plan changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ai_life_planner_active_plan', JSON.stringify(plan));
    } catch (e) {
      console.error('Failed to save plan:', e);
    }
  }, [plan]);

  // Handle plan generation
  const handleGeneratePlan = async (formData: AssessmentFormData) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success && data.plan) {
        setPlan(data.plan);
        setShowAssessmentModal(false);
        setActiveTab('overview');
      } else {
        alert('Could not generate plan. Loaded structured template instead.');
      }
    } catch (err) {
      console.error('Error generating plan:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Pillar level update
  const handleUpdatePillarLevel = (pillarId: string, level: number) => {
    setPlan((prev) => ({
      ...prev,
      topFocusPillars: prev.topFocusPillars.map((p) =>
        p.id === pillarId ? { ...p, currentLevel: level } : p
      )
    }));
  };

  // Habit Tracker Handlers
  const handleToggleHabitDay = (habitId: string, dayIndex: number) => {
    setPlan((prev) => ({
      ...prev,
      weeklyHabits: prev.weeklyHabits.map((h) => {
        if (h.id !== habitId) return h;
        const newCompleted = [...h.completedDays];
        newCompleted[dayIndex] = !newCompleted[dayIndex];
        const newCompletedCount = newCompleted.filter(Boolean).length;
        return {
          ...h,
          completedDays: newCompleted,
          streak: newCompleted[dayIndex] ? h.streak + 1 : Math.max(0, h.streak - 1)
        };
      })
    }));
  };

  const handleAddHabit = (newHabit: Omit<HabitItem, 'id' | 'completedDays' | 'streak'>) => {
    const item: HabitItem = {
      ...newHabit,
      id: 'h-' + Date.now(),
      completedDays: [false, false, false, false, false, false, false],
      streak: 1
    };
    setPlan((prev) => ({
      ...prev,
      weeklyHabits: [...prev.weeklyHabits, item]
    }));
  };

  const handleDeleteHabit = (id: string) => {
    setPlan((prev) => ({
      ...prev,
      weeklyHabits: prev.weeklyHabits.filter((h) => h.id !== id)
    }));
  };

  const handleResetWeek = () => {
    setPlan((prev) => ({
      ...prev,
      weeklyHabits: prev.weeklyHabits.map((h) => ({
        ...h,
        completedDays: [false, false, false, false, false, false, false]
      }))
    }));
  };

  // Routine Handlers
  const handleAddRoutineBlock = (newBlock: Omit<RoutineBlock, 'id'>) => {
    const item: RoutineBlock = {
      ...newBlock,
      id: 'r-' + Date.now()
    };
    setPlan((prev) => ({
      ...prev,
      dailyRoutine: [...prev.dailyRoutine, item]
    }));
  };

  const handleDeleteRoutineBlock = (id: string) => {
    setPlan((prev) => ({
      ...prev,
      dailyRoutine: prev.dailyRoutine.filter((r) => r.id !== id)
    }));
  };

  // Milestone Handlers
  const handleToggleMilestoneStatus = (id: string) => {
    setPlan((prev) => ({
      ...prev,
      growthMilestones: prev.growthMilestones.map((m) => {
        if (m.id !== id) return m;
        let nextStatus: Milestone['status'] = 'pending';
        if (m.status === 'pending') nextStatus = 'in_progress';
        else if (m.status === 'in_progress') nextStatus = 'completed';
        else nextStatus = 'pending';
        return { ...m, status: nextStatus };
      })
    }));
  };

  const handleAddMilestone = (newMilestone: Omit<Milestone, 'id'>) => {
    const item: Milestone = {
      ...newMilestone,
      id: 'm-' + Date.now()
    };
    setPlan((prev) => ({
      ...prev,
      growthMilestones: [...prev.growthMilestones, item]
    }));
  };

  const handleDeleteMilestone = (id: string) => {
    setPlan((prev) => ({
      ...prev,
      growthMilestones: prev.growthMilestones.filter((m) => m.id !== id)
    }));
  };

  // Preset Handler
  const handleSelectPreset = (presetKey: string) => {
    if (presetKey === 'tech_pro') {
      setFormInitialPreset({
        selectedPillars: ['career', 'health', 'growth'],
        primaryGoals: 'Ship side project MVP within 60 days while excelling in core engineering role.',
        biggestObstacles: ['Procrastination & context switching'],
        timeframe: '90_days',
        energyRhythm: 'early_bird',
        availableHoursPerDay: 2,
        coachingTone: 'structured'
      });
    } else if (presetKey === 'wellness') {
      setFormInitialPreset({
        selectedPillars: ['health', 'lifestyle', 'growth'],
        primaryGoals: 'Achieve 8 hours of deep restful sleep, daily mobility, and reduced mental anxiety.',
        biggestObstacles: ['Irregular sleep or low energy', 'Burnout and work-life imbalance'],
        timeframe: '90_days',
        energyRhythm: 'balanced',
        availableHoursPerDay: 1.5,
        coachingTone: 'encouraging'
      });
    } else if (presetKey === 'entrepreneur') {
      setFormInitialPreset({
        selectedPillars: ['career', 'growth', 'relationships'],
        primaryGoals: 'Scale venture ARR, eliminate non-essential work, and build high executive stamina.',
        biggestObstacles: ['Overwhelmed by too many goals'],
        timeframe: '90_days',
        energyRhythm: 'early_bird',
        availableHoursPerDay: 3,
        coachingTone: 'direct'
      });
    } else {
      setFormInitialPreset({
        selectedPillars: ['growth', 'health', 'career'],
        primaryGoals: 'Prepare for exams with deep focus sprints and build 4x weekly exercise habits.',
        biggestObstacles: ['Procrastination & context switching'],
        timeframe: '30_days',
        energyRhythm: 'balanced',
        availableHoursPerDay: 2,
        coachingTone: 'structured'
      });
    }
    setShowAssessmentModal(true);
  };

  // Export Plan to TXT
  const handleExportPlan = () => {
    const textContent = `
====================================================
AI LIFE PLANNER: ${plan.title}
Created: ${new Date(plan.createdAt).toLocaleString()}
====================================================

EXECUTIVE SUMMARY:
${plan.executiveSummary}

CORE PHILOSOPHY:
"${plan.personalPhilosophy}"

----------------------------------------------------
FOCUS PILLARS
----------------------------------------------------
${plan.topFocusPillars.map(p => `
* ${p.name} (Level ${p.currentLevel}/10)
  Target Vision: ${p.targetVision}
  Objectives: ${p.keyObjectives.join(', ')}
  Actions: ${p.actionItems.join(', ')}
`).join('\n')}

----------------------------------------------------
IDEAL DAILY ROUTINE
----------------------------------------------------
${plan.dailyRoutine.map(r => `[${r.time}] ${r.title} (${r.durationMinutes}m) - ${r.description}`).join('\n')}

----------------------------------------------------
WEEKLY HABITS
----------------------------------------------------
${plan.weeklyHabits.map(h => `* ${h.name} [${h.frequency}] (Cue: ${h.cue || 'None'}, Reward: ${h.reward || 'None'})`).join('\n')}

----------------------------------------------------
STRATEGIC MILESTONES
----------------------------------------------------
${plan.growthMilestones.map(m => `* [${m.status.toUpperCase()}] (${m.timeframe}) ${m.title}`).join('\n')}

====================================================
Exported from AI Life Planner
====================================================
    `.trim();

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${plan.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_blueprint.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAssessment={() => {
          setFormInitialPreset(undefined);
          setShowAssessmentModal(true);
        }}
        hasCustomPlan={Boolean(plan)}
        onExportPlan={handleExportPlan}
      />

      {/* Hero Header Section */}
      <HeroSection
        onStartAssessment={() => {
          setFormInitialPreset(undefined);
          setShowAssessmentModal(true);
        }}
        onExploreSample={() => {
          setPlan(SAMPLE_LIFE_PLAN);
          setActiveTab('overview');
        }}
        onSelectPreset={handleSelectPreset}
      />

      {/* Daily Focus To-Do List Section */}
      <TodoListSection />

      {/* Assessment Form Modal */}
      {showAssessmentModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md overflow-y-auto p-4 sm:p-6 lg:p-8 flex items-center justify-center">
          <div className="w-full max-w-4xl my-auto">
            <AssessmentForm
              initialData={formInitialPreset}
              onSubmit={handleGeneratePlan}
              onClose={() => setShowAssessmentModal(false)}
              isLoading={isLoading}
            />
          </div>
        </div>
      )}

      {/* Main Content Area based on Active Tab */}
      <main className="flex-1">
        {activeTab === 'overview' && (
          <PlanOverviewSection
            plan={plan}
            onUpdatePillarLevel={handleUpdatePillarLevel}
            onJumpToRoutine={() => setActiveTab('routine')}
            onJumpToHabits={() => setActiveTab('habits')}
          />
        )}

        {activeTab === 'routine' && (
          <RoutineScheduleView
            routine={plan.dailyRoutine}
            onAddBlock={handleAddRoutineBlock}
            onDeleteBlock={handleDeleteRoutineBlock}
          />
        )}

        {activeTab === 'habits' && (
          <HabitTrackerView
            habits={plan.weeklyHabits}
            onToggleHabitDay={handleToggleHabitDay}
            onAddHabit={handleAddHabit}
            onDeleteHabit={handleDeleteHabit}
            onResetWeek={handleResetWeek}
          />
        )}

        {activeTab === 'milestones' && (
          <GrowthMilestonesView
            milestones={plan.growthMilestones}
            onToggleStatus={handleToggleMilestoneStatus}
            onAddMilestone={handleAddMilestone}
            onDeleteMilestone={handleDeleteMilestone}
          />
        )}

        {activeTab === 'vision' && (
          <VisionBoardView plan={plan} />
        )}
      </main>

      {/* Interactive AI Life Coach Chat Widget */}
      <AICoachChat plan={plan} />

      {/* Footer */}
      <Footer
        onOpenAssessment={() => setShowAssessmentModal(true)}
        onResetToSample={() => {
          setPlan(SAMPLE_LIFE_PLAN);
          setActiveTab('overview');
        }}
      />
    </div>
  );
}
