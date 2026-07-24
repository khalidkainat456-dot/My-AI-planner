export type PillarCategory = 'career' | 'health' | 'relationships' | 'growth' | 'lifestyle';

export interface HabitItem {
  id: string;
  name: string;
  frequency: string;
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'anytime';
  completedDays: boolean[]; // 7 days: Sun-Sat or Mon-Sun
  streak: number;
  category: PillarCategory;
  cue?: string;
  reward?: string;
}

export interface RoutineBlock {
  id: string;
  time: string;
  title: string;
  description: string;
  category: 'morning' | 'deep_work' | 'wellness' | 'evening' | 'growth';
  durationMinutes: number;
}

export interface GoalPillar {
  id: string;
  name: string;
  category: PillarCategory;
  targetVision: string;
  currentLevel: number; // 1 to 10
  keyObjectives: string[];
  actionItems: string[];
}

export interface Milestone {
  id: string;
  title: string;
  timeframe: string;
  category: PillarCategory;
  status: 'pending' | 'in_progress' | 'completed';
}

export interface LifePlan {
  id: string;
  createdAt: string;
  title: string;
  executiveSummary: string;
  personalPhilosophy: string;
  topFocusPillars: GoalPillar[];
  dailyRoutine: RoutineBlock[];
  weeklyHabits: HabitItem[];
  growthMilestones: Milestone[];
  mindsetAdvice: string[];
}

export interface AssessmentFormData {
  selectedPillars: PillarCategory[];
  primaryGoals: string;
  biggestObstacles: string[];
  timeframe: '30_days' | '90_days' | '6_months' | '1_year';
  energyRhythm: 'early_bird' | 'night_owl' | 'balanced' | 'flexible';
  availableHoursPerDay: number;
  coachingTone: 'encouraging' | 'structured' | 'direct' | 'holistic';
  customDetails: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
