import { LifePlan, AssessmentFormData } from '../types';

export const SAMPLE_ASSESSMENT_FORM: AssessmentFormData = {
  selectedPillars: ['career', 'health', 'growth'],
  primaryGoals: 'Build consistent focus, launch my side project, improve physical endurance and sleep quality.',
  biggestObstacles: ['Procrastination & context switching', 'Irregular sleep schedule', 'Overwhelmed by too many goals at once'],
  timeframe: '90_days',
  energyRhythm: 'early_bird',
  availableHoursPerDay: 2,
  coachingTone: 'structured',
  customDetails: 'Working full-time in tech, want a sustainable 90-day execution routine without burning out.',
};

export const SAMPLE_LIFE_PLAN: LifePlan = {
  id: 'sample-plan-1',
  createdAt: new Date().toISOString(),
  title: '90-Day High-Performance & Equilibrium Blueprint',
  executiveSummary: 'A structured, sustainably paced roadmap designed to sharpen your cognitive focus, launch your personal venture, and build unbreakable physical and sleep foundations.',
  personalPhilosophy: 'Focus on directional momentum over perfection. Small, compounding daily wins build extraordinary quarterly transformations.',
  topFocusPillars: [
    {
      id: 'p-1',
      name: 'Physical & Mental Vitality',
      category: 'health',
      targetVision: 'Achieve deep 8-hour sleep cycles, consistent energy levels, and elevated physical endurance.',
      currentLevel: 6,
      keyObjectives: [
        'Establish fixed 10:30 PM wind-down and 6:30 AM wake routine',
        'Incorporate 45 minutes of moderate physical activity 4x weekly',
        'Daily 10-minute mindfulness/breathwork session post-work'
      ],
      actionItems: [
        'Set blue-light filter and phone-free bedroom rule at 9:30 PM',
        'Prepare gym gear the night before each workout day',
        'Keep hydration bottle at work desk with daily 2.5L target'
      ]
    },
    {
      id: 'p-2',
      name: 'Career & Venture Launch',
      category: 'career',
      targetVision: 'Ship MVP of side project within 60 days while maintaining top professional performance.',
      currentLevel: 5,
      keyObjectives: [
        'Dedicate 90 uninterrupted focus minutes every morning before core work',
        'Complete core product features by Day 45',
        'Conduct beta testing with 15 initial users by Day 75'
      ],
      actionItems: [
        'Block 7:00 AM - 8:30 AM daily in calendar as non-negotiable deep work',
        'Use 25-minute Pomodoro sprints for rapid code & design iterations',
        'Maintain a single task backlog ranked strictly by impact'
      ]
    },
    {
      id: 'p-3',
      name: 'Mindset & Continuous Growth',
      category: 'growth',
      targetVision: 'Master deep focus techniques and consume high-signal books over reactive content.',
      currentLevel: 7,
      keyObjectives: [
        'Read 15 pages of high-impact non-fiction daily (2 books/month)',
        'Conduct a 15-minute weekly reflection every Sunday evening',
        'Limit low-value social media scrolling to under 20 mins/day'
      ],
      actionItems: [
        'Keep kindle or physical book on nightstand and in work bag',
        'Journal weekly wins, blockers, and friction points in habit log',
        'App-lock distracting social media apps after 8:00 PM'
      ]
    }
  ],
  dailyRoutine: [
    {
      id: 'r-1',
      time: '06:30 AM - 07:00 AM',
      title: 'Morning Ignition & Hydration',
      description: 'Drink 500ml water, light mobility stretching, 10 mins morning sunlight exposure.',
      category: 'morning',
      durationMinutes: 30
    },
    {
      id: 'r-2',
      time: '07:00 AM - 08:30 AM',
      title: 'Deep Focus Sprint (Venture Development)',
      description: 'Zero notifications. Solitary, high-leverage focus on core side project goals.',
      category: 'deep_work',
      durationMinutes: 90
    },
    {
      id: 'r-3',
      time: '12:30 PM - 01:15 PM',
      title: 'Midday Reset & Nourishment',
      description: 'Nutrient-rich lunch, 15-minute outdoors walk without audio input.',
      category: 'wellness',
      durationMinutes: 45
    },
    {
      id: 'r-4',
      time: '05:30 PM - 06:30 PM',
      title: 'Physical Conditioning / Exercise',
      description: 'Strength training or aerobic exercise depending on weekly rotation schedule.',
      category: 'wellness',
      durationMinutes: 60
    },
    {
      id: 'r-5',
      time: '09:30 PM - 10:30 PM',
      title: 'Wind-down & Sleep Hygiene Ritual',
      description: 'Dim lights, disconnect screens, light reading, gratitude review, prep for tomorrow.',
      category: 'evening',
      durationMinutes: 60
    }
  ],
  weeklyHabits: [
    {
      id: 'h-1',
      name: '7:00 AM Deep Work Block',
      frequency: 'Mon-Fri',
      timeOfDay: 'morning',
      completedDays: [true, true, true, true, true, false, false],
      streak: 12,
      category: 'career',
      cue: 'After morning coffee',
      reward: '10 min relaxed tea break'
    },
    {
      id: 'h-2',
      name: '45m Workout / Physical Activity',
      frequency: '4x / week',
      timeOfDay: 'afternoon',
      completedDays: [true, false, true, true, false, true, false],
      streak: 8,
      category: 'health',
      cue: 'Finish work day',
      reward: 'Protein smoothie'
    },
    {
      id: 'h-3',
      name: '15 Pages Mindset Reading',
      frequency: 'Daily',
      timeOfDay: 'evening',
      completedDays: [true, true, true, true, true, true, false],
      streak: 19,
      category: 'growth',
      cue: 'Bedtime preparation',
      reward: 'Restful sleep feeling accomplished'
    },
    {
      id: 'h-4',
      name: 'No screens post 9:30 PM',
      frequency: 'Daily',
      timeOfDay: 'evening',
      completedDays: [false, true, true, true, true, false, true],
      streak: 5,
      category: 'health',
      cue: 'Alarm sounds at 9:30 PM',
      reward: 'Waking up refreshed'
    },
    {
      id: 'h-5',
      name: 'Weekly Review & Planning',
      frequency: 'Sunday',
      timeOfDay: 'evening',
      completedDays: [false, false, false, false, false, false, true],
      streak: 4,
      category: 'growth',
      cue: 'Sunday 6 PM calendar notification',
      reward: 'Clear, stress-free mindset for Monday'
    }
  ],
  growthMilestones: [
    {
      id: 'm-1',
      title: 'Complete Side Project Product Specs & User Flow Diagrams',
      timeframe: 'Week 2',
      category: 'career',
      status: 'completed'
    },
    {
      id: 'm-2',
      title: 'Build & Deploy Core MVP Functionality',
      timeframe: 'Week 6',
      category: 'career',
      status: 'in_progress'
    },
    {
      id: 'm-3',
      title: 'Maintain 21 Consecutive Days of Morning Focus Routine',
      timeframe: 'Week 4',
      category: 'growth',
      status: 'in_progress'
    },
    {
      id: 'm-4',
      title: 'Complete First 15k-Step Outdoor Hike & Benchmark Endurance',
      timeframe: 'Week 8',
      category: 'health',
      status: 'pending'
    },
    {
      id: 'm-5',
      title: 'Launch Beta & Gather Feedback from 15 Targeted Users',
      timeframe: 'Week 12',
      category: 'career',
      status: 'pending'
    }
  ],
  mindsetAdvice: [
    'Protect your high-energy hours fiercely. Never schedule reactive tasks (emails, messages) during your morning focus window.',
    'Consistency always beats intensity. On low energy days, execute 20% of your routine rather than skipping entirely.',
    'Treat your evening wind-down with the same discipline as a business deadline. Recovery fuels sustainable achievement.'
  ]
};
