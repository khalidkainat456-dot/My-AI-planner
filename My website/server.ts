import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { LifePlan } from './src/types.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '5mb' }));

  // Helper to initialize GoogleGenAI safely
  const getGenAIClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is missing. AI generation will fall back to smart simulated responses.');
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  };

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', hasGeminiKey: Boolean(process.env.GEMINI_API_KEY) });
  });

  // Generate Personalized Life Plan
  app.post('/api/generate-plan', async (req, res) => {
    try {
      const formData = req.body;
      const ai = getGenAIClient();

      if (!ai) {
        // Return structured fallback plan if API key is not present
        return res.json({
          success: true,
          plan: {
            id: 'plan-' + Date.now(),
            createdAt: new Date().toISOString(),
            title: `${formData.timeframe?.replace('_', ' ').toUpperCase() || '90-DAY'} High-Impact Personalized Life Blueprint`,
            executiveSummary: `Custom blueprint focused on ${formData.selectedPillars?.join(', ') || 'vital life areas'}. Tailored specifically for an ${formData.energyRhythm || 'optimized'} daily routine with ${formData.availableHoursPerDay || 2} hours of daily high-focus allocation.`,
            personalPhilosophy: 'Focus on directional momentum over perfection. Small, compounding daily actions create transformative quarterly breakthroughs.',
            topFocusPillars: (formData.selectedPillars || ['career', 'health', 'growth']).slice(0, 3).map((pillar: string, idx: number) => ({
              id: `p-${idx + 1}`,
              name: pillar.charAt(0).toUpperCase() + pillar.slice(1) + ' Optimization',
              category: pillar,
              targetVision: `Achieve top-tier clarity and consistent execution in your ${pillar} goals over the next ${formData.timeframe || '90 days'}.`,
              currentLevel: 6,
              keyObjectives: [
                `Establish non-negotiable daily anchor habit for ${pillar}`,
                `Eliminate top obstacle: ${formData.biggestObstacles?.[0] || 'distraction & context switching'}`,
                `Reach key milestone milestone by halfway point`
              ],
              actionItems: [
                `Schedule dedicated 45-min block daily for ${pillar}`,
                `Track progress nightly using weekly habit tracker`,
                `Perform weekly Sunday reflection on momentum and friction`
              ]
            })),
            dailyRoutine: [
              { id: 'r-1', time: '07:00 AM - 07:30 AM', title: 'Morning Alignment & Hydration', description: 'Sunlight exposure, hydration, brief mobility & daily priority review.', category: 'morning', durationMinutes: 30 },
              { id: 'r-2', time: '07:30 AM - 09:00 AM', title: 'Deep Focus Sprint', description: `Dedicated focus sprint on core ${formData.selectedPillars?.[0] || 'career'} objectives. Zero social media or slack notifications.`, category: 'deep_work', durationMinutes: 90 },
              { id: 'r-3', time: '12:30 PM - 01:15 PM', title: 'Midday Energy Reset', description: 'Balanced meal, 15-minute outdoor walking break to refresh cognitive bandwidth.', category: 'wellness', durationMinutes: 45 },
              { id: 'r-4', time: '05:30 PM - 06:30 PM', title: 'Physical & Habit Building Block', description: 'Exercise, skill building, or dedicated personal project time.', category: 'growth', durationMinutes: 60 },
              { id: 'r-5', time: '09:30 PM - 10:15 PM', title: 'Evening Shutdown & Wind-down', description: 'Disconnect screens, habit logging, reading, and prep for tomorrow morning.', category: 'evening', durationMinutes: 45 }
            ],
            weeklyHabits: [
              { id: 'h-1', name: 'Morning Focus Sprint', frequency: 'Mon-Fri', timeOfDay: 'morning', completedDays: [true, true, true, false, true, false, false], streak: 5, category: formData.selectedPillars?.[0] || 'career', cue: 'Morning coffee', reward: '5 min stretch' },
              { id: 'h-2', name: 'Physical Conditioning / Walk', frequency: '4x/week', timeOfDay: 'afternoon', completedDays: [true, false, true, true, false, true, false], streak: 4, category: 'health', cue: 'Work wrap up', reward: 'Refreshing smoothie' },
              { id: 'h-3', name: '15m High-Signal Growth Reading', frequency: 'Daily', timeOfDay: 'evening', completedDays: [true, true, true, true, true, true, false], streak: 6, category: 'growth', cue: 'Bedside prep', reward: 'Relaxed mind' },
              { id: 'h-4', name: 'Screen-Free Winddown @ 9:30 PM', frequency: 'Daily', timeOfDay: 'evening', completedDays: [false, true, true, true, true, false, true], streak: 4, category: 'health', cue: 'Night alarm', reward: 'Deeper sleep' }
            ],
            growthMilestones: [
              { id: 'm-1', title: `Define explicit roadmap for ${formData.primaryGoals || 'core goals'}`, timeframe: 'Week 1', category: 'growth', status: 'completed' },
              { id: 'm-2', title: 'Complete 14 consecutive days of daily focus sprint', timeframe: 'Week 3', category: 'career', status: 'in_progress' },
              { id: 'm-3', title: 'Achieve 80%+ weekly habit consistency score', timeframe: 'Week 6', category: 'health', status: 'pending' },
              { id: 'm-4', title: 'Review & celebrate halfway transformation milestones', timeframe: 'Week 8', category: 'growth', status: 'pending' }
            ],
            mindsetAdvice: [
              `Address your primary obstacle (${formData.biggestObstacles?.[0] || 'friction'}) by making starting as easy as 2 minutes.`,
              'Protect your energy peak hours aggressively. Energy management matters far more than simple time management.',
              'A missed habit once is an accident. A missed habit twice is the start of a new habit. Never miss twice.'
            ]
          }
        });
      }

      const prompt = `You are a world-class AI Life Strategist & Executive Performance Coach. 
Analyze the following user assessment and generate a deeply customized, actionable, and inspiring Life Plan.

User Input:
- Selected Focus Pillars: ${formData.selectedPillars?.join(', ')}
- Primary Goals & Ambitions: ${formData.primaryGoals}
- Biggest Obstacles / Pain Points: ${formData.biggestObstacles?.join(', ')}
- Target Timeframe: ${formData.timeframe}
- Natural Energy Rhythm: ${formData.energyRhythm}
- Available Daily Focus Hours: ${formData.availableHoursPerDay} hours/day
- Preferred Coaching Tone: ${formData.coachingTone}
- Additional Context / Details: ${formData.customDetails || 'None provided'}

Generate a structured JSON response conforming strictly to the requested schema. Provide inspiring, tailored titles, realistic timeblocks, clear habit cues, and actionable growth steps.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          systemInstruction: 'You are an elite life planning AI strategist. Always return valid structured JSON with realistic, highly specific routines, habits with cues/rewards, and pillar strategies matching the user profile.',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              executiveSummary: { type: Type.STRING },
              personalPhilosophy: { type: Type.STRING },
              topFocusPillars: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    category: { type: Type.STRING },
                    targetVision: { type: Type.STRING },
                    currentLevel: { type: Type.NUMBER },
                    keyObjectives: { type: Type.ARRAY, items: { type: Type.STRING } },
                    actionItems: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ['id', 'name', 'category', 'targetVision', 'currentLevel', 'keyObjectives', 'actionItems']
                }
              },
              dailyRoutine: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    time: { type: Type.STRING },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    category: { type: Type.STRING },
                    durationMinutes: { type: Type.NUMBER }
                  },
                  required: ['id', 'time', 'title', 'description', 'category', 'durationMinutes']
                }
              },
              weeklyHabits: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    frequency: { type: Type.STRING },
                    timeOfDay: { type: Type.STRING },
                    category: { type: Type.STRING },
                    cue: { type: Type.STRING },
                    reward: { type: Type.STRING }
                  },
                  required: ['id', 'name', 'frequency', 'timeOfDay', 'category']
                }
              },
              growthMilestones: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    timeframe: { type: Type.STRING },
                    category: { type: Type.STRING },
                    status: { type: Type.STRING }
                  },
                  required: ['id', 'title', 'timeframe', 'category', 'status']
                }
              },
              mindsetAdvice: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ['title', 'executiveSummary', 'personalPhilosophy', 'topFocusPillars', 'dailyRoutine', 'weeklyHabits', 'growthMilestones', 'mindsetAdvice']
          }
        }
      });

      const jsonText = response.text || '{}';
      const parsedData = JSON.parse(jsonText);

      // Enhance habits with client tracking arrays
      const habitsWithTracking = (parsedData.weeklyHabits || []).map((h: any, i: number) => ({
        ...h,
        id: h.id || `h-${i + 1}`,
        completedDays: [false, false, false, false, false, false, false],
        streak: Math.floor(Math.random() * 5) + 1
      }));

      const plan: LifePlan = {
        id: 'plan-' + Date.now(),
        createdAt: new Date().toISOString(),
        title: parsedData.title || 'Personalized Life Plan',
        executiveSummary: parsedData.executiveSummary || 'Your custom roadmap for growth and consistency.',
        personalPhilosophy: parsedData.personalPhilosophy || 'Direction over velocity.',
        topFocusPillars: (parsedData.topFocusPillars || []).map((p: any, i: number) => ({ ...p, id: p.id || `p-${i + 1}` })),
        dailyRoutine: (parsedData.dailyRoutine || []).map((r: any, i: number) => ({ ...r, id: r.id || `r-${i + 1}` })),
        weeklyHabits: habitsWithTracking,
        growthMilestones: (parsedData.growthMilestones || []).map((m: any, i: number) => ({ ...m, id: m.id || `m-${i + 1}` })),
        mindsetAdvice: parsedData.mindsetAdvice || []
      };

      res.json({ success: true, plan });
    } catch (err: any) {
      console.error('Error generating AI plan:', err);
      res.status(500).json({ success: false, error: err.message || 'Failed to generate plan' });
    }
  });

  // Refine Plan or Ask AI Life Coach Question
  app.post('/api/refine-plan', async (req, res) => {
    try {
      const { plan, userQuery, chatHistory } = req.body;
      const ai = getGenAIClient();

      if (!ai) {
        return res.json({
          success: true,
          answer: `Here is a helpful coaching suggestion for your query: "${userQuery}". Try breaking your goal down into 10-minute micro-habits and anchoring them immediately after an established routine like your morning coffee.`
        });
      }

      const systemInstruction = `You are the user's dedicated AI Life Strategist & Executive Performance Coach. 
The user has an active Life Plan titled: "${plan?.title || 'My Plan'}".
Executive Summary: "${plan?.executiveSummary || ''}".
Provide encouraging, crisp, structured, and highly actionable advice to help them navigate challenges, adjust schedules, or stay accountable. Keep responses concise (under 200 words) with clear bullet points.`;

      const contents = [
        ...((chatHistory || []).map((msg: any) => `${msg.sender === 'user' ? 'User' : 'Coach'}: ${msg.text}`)),
        `User Question: ${userQuery}`
      ].join('\n\n');

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents,
        config: {
          systemInstruction
        }
      });

      res.json({
        success: true,
        answer: response.text || 'Keep building consistency one day at a time!'
      });
    } catch (err: any) {
      console.error('Error refining plan:', err);
      res.status(500).json({ success: false, error: err.message || 'Failed to answer' });
    }
  });

  // Vite middleware for dev or static server for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
