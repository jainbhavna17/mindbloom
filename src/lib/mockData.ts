// Mock data for MindBloom platform

export const pedagogyMethods = [
  { id: 'visual', name: 'Visual Learning', icon: 'Eye', description: 'Learning through images, videos, and visual aids' },
  { id: 'interactive', name: 'Interactive', icon: 'MousePointer', description: 'Hands-on activities and interactive exercises' },
  { id: 'story', name: 'Story-based', icon: 'BookOpen', description: 'Learning through narratives and storytelling' },
  { id: 'gamified', name: 'Gamified', icon: 'Gamepad2', description: 'Game-like elements with rewards and challenges' },
  { id: 'audio', name: 'Text + Audio', icon: 'Headphones', description: 'Combined reading and listening approach' },
  { id: 'hands-on', name: 'Hands-on Virtual', icon: 'Hand', description: 'Virtual manipulation and experimentation' },
  { id: 'slow', name: 'Slow-paced', icon: 'Clock', description: 'Extended time with gentle progression' },
];

export const mockSessions = [
  {
    id: 1,
    method: 'visual',
    title: 'Colors & Shapes',
    attention: 78,
    focus: 82,
    engagement: 85,
    duration: 15,
    completed: true,
  },
  {
    id: 2,
    method: 'interactive',
    title: 'Touch & Feel',
    attention: 65,
    focus: 70,
    engagement: 88,
    duration: 12,
    completed: true,
  },
  {
    id: 3,
    method: 'story',
    title: 'The Magic Garden',
    attention: 90,
    focus: 88,
    engagement: 95,
    duration: 18,
    completed: true,
  },
  {
    id: 4,
    method: 'gamified',
    title: 'Number Quest',
    attention: 72,
    focus: 75,
    engagement: 92,
    duration: 20,
    completed: true,
  },
  {
    id: 5,
    method: 'audio',
    title: 'Listen & Learn',
    attention: 60,
    focus: 55,
    engagement: 65,
    duration: 10,
    completed: true,
  },
  {
    id: 6,
    method: 'hands-on',
    title: 'Build Together',
    attention: 85,
    focus: 80,
    engagement: 90,
    duration: 25,
    completed: true,
  },
  {
    id: 7,
    method: 'slow',
    title: 'Calm Counting',
    attention: 70,
    focus: 78,
    engagement: 75,
    duration: 30,
    completed: true,
  },
];

export const mockLearningDNA = {
  preferredPedagogy: ['story', 'visual', 'gamified'],
  attentionSpan: {
    optimal: '15-20 minutes',
    range: 'Short to Medium',
    peakTime: 'Morning (9-11 AM)',
  },
  strengths: [
    'Visual pattern recognition',
    'Creative thinking',
    'Narrative comprehension',
    'Problem-solving with games',
  ],
  supportAreas: [
    'Audio-only learning',
    'Extended focus periods',
    'Abstract concepts',
  ],
  bestTimeToLearn: 'Morning (9-11 AM)',
  sensorySensitivity: {
    visual: 'Low',
    auditory: 'Medium',
    tactile: 'Low',
  },
  recommendations: [
    'Use visual aids and colorful materials',
    'Incorporate storytelling into lessons',
    'Add game elements for motivation',
    'Keep sessions under 20 minutes',
    'Schedule learning in morning hours',
  ],
};

export const mockStudent = {
  id: 1,
  name: 'Alex',
  age: 8,
  avatar: '🧒',
  grade: '3rd Grade',
  learningProfile: 'Visual-Kinesthetic Learner',
  totalSessions: 24,
  completedModules: 12,
  currentStreak: 5,
  lastActive: '2 hours ago',
};

export const mockProgressData = [
  { week: 'Week 1', attention: 45, engagement: 50, focus: 40 },
  { week: 'Week 2', attention: 52, engagement: 58, focus: 48 },
  { week: 'Week 3', attention: 60, engagement: 65, focus: 55 },
  { week: 'Week 4', attention: 68, engagement: 72, focus: 65 },
  { week: 'Week 5', attention: 75, engagement: 80, focus: 72 },
  { week: 'Week 6', attention: 78, engagement: 85, focus: 78 },
];

export const mockEyeTrackingData = [
  { x: 30, y: 20, intensity: 0.8 },
  { x: 50, y: 30, intensity: 0.9 },
  { x: 45, y: 50, intensity: 0.7 },
  { x: 60, y: 40, intensity: 0.6 },
  { x: 70, y: 60, intensity: 0.85 },
];

export const mockEmotionData = {
  current: 'happy',
  history: [
    { time: '0:00', emotion: 'neutral' },
    { time: '2:00', emotion: 'happy' },
    { time: '5:00', emotion: 'focused' },
    { time: '8:00', emotion: 'happy' },
    { time: '10:00', emotion: 'neutral' },
  ],
};

export const mockTherapistNotes = [
  {
    id: 1,
    date: '2024-01-15',
    note: 'Alex showed significant improvement in visual learning tasks. Recommend increasing story-based content.',
    author: 'Dr. Sarah Chen',
  },
  {
    id: 2,
    date: '2024-01-10',
    note: 'Response to gamified content is excellent. Consider adding more reward-based activities.',
    author: 'Dr. Sarah Chen',
  },
];

export const mockTasks = [
  { id: 1, title: 'Complete visual patterns worksheet', status: 'completed', dueDate: '2024-01-14' },
  { id: 2, title: 'Story comprehension: The Magic Tree', status: 'in-progress', dueDate: '2024-01-16' },
  { id: 3, title: 'Number matching game', status: 'pending', dueDate: '2024-01-18' },
];

export const mockAIContent = {
  videoLesson: {
    title: 'Understanding Colors with Stories',
    description: 'A personalized video lesson combining visual learning with storytelling',
    duration: '12 minutes',
    thumbnail: '🎬',
  },
  worksheet: {
    title: 'Color Matching Adventure',
    description: 'Interactive worksheet with visual patterns and game elements',
    pages: 4,
    thumbnail: '📝',
  },
  slides: {
    title: 'Journey Through Colors',
    description: 'Animated slide presentation with engaging visuals',
    slides: 15,
    thumbnail: '📊',
  },
  story: {
    title: 'The Rainbow Explorer',
    description: 'A custom story that teaches color concepts through adventure',
    readingTime: '8 minutes',
    thumbnail: '📖',
  },
};
