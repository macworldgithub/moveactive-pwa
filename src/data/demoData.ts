import { ASSETS } from '../assets/images';
import type { DemoProduct, SharedDemoState, WeeklyBarPoint } from '../types/demo';

export const SEEDED_METRICS = {
  communityMembers: 1284,
  movementMinutes: 8420,
  weeklyStartsTotal: 324,
};

export const WEEKLY_BAR_SERIES: WeeklyBarPoint[] = [
  { day: 'Mon', heightPct: 43 },
  { day: 'Tue', heightPct: 68 },
  { day: 'Wed', heightPct: 54 },
  { day: 'Thu', heightPct: 83 },
  { day: 'Fri', heightPct: 61 },
  { day: 'Sat', heightPct: 96, isPeak: true },
  { day: 'Sun', heightPct: 76 },
];

export const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: 'prod-mat',
    name: 'Studio Grip Mat · Espresso',
    subtitle: 'Natural rubber · 5mm cushion',
    priceLabel: '$98 demo',
    image: ASSETS.curatedStudio,
  },
  {
    id: 'prod-socks',
    name: 'Classic Crew Grip Socks',
    subtitle: 'Organic cotton · Plum weave',
    priceLabel: '$24 demo',
    image: ASSETS.studioBreath,
  },
];

export function createInitialDemoState(): SharedDemoState {
  return {
    demoOrders: 0,
    demoSessionsCompleted: 0,
    partners: [
      {
        id: 'partner-form-feeling',
        name: 'Form & Feeling',
        location: 'Richmond',
        specialty: 'Reformer Pilates & Breathwork',
        status: 'awaiting_review',
        image: ASSETS.formAndFeeling,
        classesPerWeek: 28,
        featured: false,
      },
      {
        id: 'partner-stillness',
        name: 'Stillness Studio',
        location: 'South Yarra',
        specialty: 'Mat Pilates & Slow Flow',
        status: 'approved',
        image: ASSETS.studioReformer,
        classesPerWeek: 34,
        featured: true,
      },
      {
        id: 'partner-light-loom',
        name: 'Light & Loom',
        location: 'Fitzroy',
        specialty: 'Mobility & Recovery',
        status: 'approved',
        image: ASSETS.studioBreath,
        classesPerWeek: 22,
        featured: true,
      },
    ],
    classes: [
      {
        id: 'class-1',
        title: 'Morning Reformer Foundations',
        studioName: 'Stillness Studio',
        durationMin: 45,
        modality: 'Reformer',
        level: 'All levels',
        image: ASSETS.studioReformer,
        published: true,
      },
      {
        id: 'class-2',
        title: 'Grounded Mobility & Spine',
        studioName: 'Light & Loom',
        durationMin: 30,
        modality: 'Mobility',
        level: 'Gentle',
        image: ASSETS.curatedStudio,
        published: true,
      },
      {
        id: 'class-3',
        title: 'Evening Breath & Downregulate',
        studioName: 'Form & Feeling',
        durationMin: 20,
        modality: 'Breathwork',
        level: 'Open',
        image: ASSETS.studioBreath,
        published: true,
      },
    ],
    activities: [],
  };
}
