import { ASSETS, photo } from '../assets/images';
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
        name: 'Core Collective',
        location: 'Prahran',
        specialty: 'Reformer',
        status: 'approved',
        image: ASSETS.curatedStudio,
        classesPerWeek: 34,
        featured: true,
      },
      {
        id: 'partner-light-loom',
        name: 'Still Movement',
        location: 'South Yarra',
        specialty: 'Mat Pilates',
        status: 'approved',
        image: ASSETS.studioReformer,
        classesPerWeek: 22,
        featured: false,
      },
    ],
    classes: [
      {
        id: 'class-1',
        title: 'Your full-body reset',
        studioName: 'Mia Chen',
        durationMin: 15,
        modality: 'Reformer',
        level: 'Beginner', image: ASSETS.studioReformer,
        published: true,
        essentials: [
          { name: 'Crew Grip Socks', variant: 'Sweetie Candy Pink', image: photo('pink-socks.jpg', ASSETS.curatedStudio) },
          { name: 'Microfibre Reformer Mat', variant: 'Check Powder Blue', image: photo('reformer-mat.jpg', ASSETS.curatedStudio) },
        ],
      },
      {
        id: 'class-slow-strength',
        title: 'Find your slow strength',
        studioName: 'Sophie James',
        durationMin: 20,
        modality: 'Mat Pilates',
        level: 'All levels',
        image: ASSETS.curatedStudio,
        published: true,
      },
      {
        id: 'class-2',
        title: 'A stronger kind of flow',
        studioName: 'Mia Chen',
        durationMin: 30,
        modality: 'Reformer',
        level: 'Intermediate', image: photo('instructor.jpg', ASSETS.studioReformer),
        published: true,
        premium: true,
        essentials: [
          { name: 'Crew Grip Socks', variant: 'Donut Ice Blue', image: photo('donut-socks.jpg', ASSETS.curatedStudio) },
          { name: 'Microfibre Reformer Mat', variant: 'Check Powder Blue', image: photo('reformer-mat.jpg', ASSETS.curatedStudio) },
        ],
      },
      {
        id: 'class-morning-mat',
        title: 'Morning mat ritual',
        studioName: 'Sophie James',
        durationMin: 12,
        modality: 'Mat Pilates',
        level: 'Beginner',
        image: ASSETS.studioBreath,
        published: true, premium: true,
      },
      {
        id: 'class-3',
        title: 'The mindful movement edit',
        studioName: 'Mia Chen',
        durationMin: 25,
        modality: 'Reformer',
        level: 'All levels',
        image: photo('instructor.jpg', ASSETS.studioReformer),
        published: false,
        essentials: [
          { name: 'Crew Grip Socks', variant: 'Sweetie Candy Pink', image: photo('pink-socks.jpg', ASSETS.curatedStudio) },
        ],
      },
    ],
    activities: [],
  };
}
