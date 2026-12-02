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
        status: 'approved',
        image: '/partner-form-feeling.jpg',
        classesPerWeek: 28,
        featured: false,
        description: 'Your neighbourhood reformer space. Small classes and considered movement, with room to grow.',
      },
      {
        id: 'partner-stillness',
        name: 'Core Collective',
        location: 'Prahran',
        specialty: 'Reformer & Mat Pilates',
        status: 'approved',
        image: '/partner-core-collective.jpg',
        classesPerWeek: 34,
        featured: true,
        description: 'A little space to reconnect. Thoughtful reformer and mat classes, experienced instructors and a warm welcome — wherever you are in your practice.',
      },
      {
        id: 'partner-light-loom',
        name: 'Still Movement',
        location: 'South Yarra',
        specialty: 'Strength & Reformer Pilates',
        status: 'approved',
        image: '/partner-still-movement.jpg',
        classesPerWeek: 22,
        featured: false,
        description: 'Strength without the rush. A calm, welcoming studio for mindful movement and everyday progress.',
      },
    ],
    classes: [
      {
        id: 'class-1',
        title: 'Your full-body reset',
        studioName: 'Mia Chen',
        durationMin: 15,
        modality: 'Reformer',
        level: 'All levels',
        image: '/studio-content-reset.jpg',
        published: true,
        essentials: [
          { name: 'Crew Grip Socks', variant: 'Sweetie Candy Pink', image: ASSETS.studioBreath },
          { name: 'Microfibre Reformer Mat', variant: 'Check Powder Blue', image: ASSETS.studioReformer },
        ],
      },
      {
        id: 'class-2',
        title: 'A stronger kind of flow',
        studioName: 'Mia Chen',
        durationMin: 30,
        modality: 'Reformer',
        level: 'Gentle',
        image: '/studio-content-reset.jpg',
        published: true,
        premium: true,
        essentials: [
          { name: 'Crew Grip Socks', variant: 'Donut Ice Blue', image: ASSETS.studioBreath },
          { name: 'Microfibre Reformer Mat', variant: 'Check Powder Blue', image: ASSETS.studioReformer },
        ],
      },
      {
        id: 'class-3',
        title: 'The mindful movement edit',
        studioName: 'Mia Chen',
        durationMin: 25,
        modality: 'Reformer',
        level: 'All levels',
        image: '/studio-content-reset.jpg',
        published: false,
        essentials: [
          { name: 'Crew Grip Socks', variant: 'Sweetie Candy Pink', image: ASSETS.studioBreath },
        ],
      },
    ],
    activities: [],
  };
}

