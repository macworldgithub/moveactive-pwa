import { ASSETS } from '../assets/images';
import type { DemoProduct, SharedDemoState, WeeklyBarPoint } from '../types/demo';
export const SEEDED_METRICS = { communityMembers: 1284, movementMinutes: 8420, weeklyStartsTotal: 324 };
export const WEEKLY_BAR_SERIES: WeeklyBarPoint[] = [
  { day: 'Mon', heightPct: 43 }, { day: 'Tue', heightPct: 68 }, { day: 'Wed', heightPct: 54 },
  { day: 'Thu', heightPct: 83 }, { day: 'Fri', heightPct: 61 }, { day: 'Sat', heightPct: 96, isPeak: true }, { day: 'Sun', heightPct: 76 },
];
export const money = (value: number) => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(value);
export const DEMO_PRODUCTS: DemoProduct[] = [
  { id: 'pink-socks', name: 'Crew Grip Socks', subtitle: 'Sweetie Candy Pink', price: 22.95, priceLabel: '$22.95', category: 'Grip socks', image: ASSETS.pinkSocks, description: 'A little grip. A lot of confidence. Soft crew socks made for your next Pilates, barre or yoga session.' },
  { id: 'blue-socks', name: 'Crew Grip Socks', subtitle: 'Donut Ice Blue', price: 22.95, priceLabel: '$22.95', category: 'Grip socks', image: ASSETS.blueSocks, description: 'Your everyday dose of feel-good movement. Cushioned grip socks with a little personality for every practice.' },
  { id: 'yoga-mat', name: 'Microfibre Yoga Mat', subtitle: 'Check Espresso', price: 109, priceLabel: '$109.00', category: 'Mats & towels', image: ASSETS.yogaMat, description: 'Your own little space to move. A soft microfibre surface and supportive natural rubber base for your daily practice.' },
  { id: 'reformer-mat', name: 'Microfibre Reformer Mat', subtitle: 'Check Powder Blue', price: 79, priceLabel: '$79.00', category: 'Mats & towels', image: ASSETS.reformerMat, description: 'A considered layer of comfort for the reformer. Bring a little colour and confidence to your studio practice.' },
  { id: 'grip-towel', name: 'Mat Grip Towel', subtitle: 'Polka Dot Navy', price: 79, priceLabel: '$79.00', category: 'Mats & towels', image: ASSETS.towel, description: 'Soft, absorbent and ready to move with you. A studio essential for every feel-good session.' },
  { id: 'pilates-ball', name: 'Pilates Ball', subtitle: 'Cabernet', price: 20, priceLabel: '$20.00', category: 'Equipment', image: ASSETS.ball, description: 'A small essential with plenty of possibility. Add a little support and challenge to your mat practice.' },
];
const essentials = (...ids: string[]) => DEMO_PRODUCTS.filter(p => ids.includes(p.id)).map(p => ({ name: p.name, variant: p.subtitle, image: p.image }));
export function createInitialDemoState(): SharedDemoState {
  return {
    demoOrders: 0,
    demoSessionsCompleted: 0,
    activities: [
      {
        id: 'seed-act-1',
        title: 'Updated Form & Feeling',
        detail: 'Partner workspace',
        perspective: 'studio',
        timestampLabel: '2 Dec, 12:26 pm',
      },
      {
        id: 'seed-act-2',
        title: 'Updated Core Collective',
        detail: 'Partner workspace',
        perspective: 'studio',
        timestampLabel: '2 Dec, 12:26 pm',
      },
      {
        id: 'seed-act-3',
        title: 'Updated Core Collective',
        detail: 'Partner workspace',
        perspective: 'studio',
        timestampLabel: '2 Dec, 12:25 pm',
      },
    ],
    orders: [],
    completedSessionIds: [],
    savedIds: [],
    cart: [],
    premiumAccess: false,
    member: { name: 'Amelia', area: 'Prahran', style: 'Reformer', reminders: false },
    partners: [
      { id: 'partner-stillness', name: 'Core Collective', location: 'Prahran', specialty: 'Reformer & Mat Pilates', status: 'approved', image: ASSETS.curatedStudio, classesPerWeek: 34, featured: true, description: 'A little space to reconnect. Thoughtful reformer and mat classes, experienced instructors and a warm welcome — wherever you are in your practice.' },
      { id: 'partner-light-loom', name: 'Still Movement', location: 'South Yarra', specialty: 'Mat Pilates', status: 'approved', image: ASSETS.studioReformer, classesPerWeek: 22, featured: false, description: 'Strength without the rush. A calm, welcoming studio for mindful movement and everyday progress.' },
      { id: 'partner-form-feeling', name: 'Form & Feeling', location: 'Richmond', specialty: 'Reformer Pilates', status: 'approved', image: ASSETS.lifestyle, classesPerWeek: 28, featured: false, description: 'Your neighbourhood reformer space. Small classes and considered movement, with room to grow.' },
    ],
    classes: [
      { id: 'class-1', title: 'Your full-body reset', studioName: 'Mia Chen', durationMin: 15, modality: 'Reformer', level: 'Beginner', image: ASSETS.studioReformer, published: true, partnerId: 'partner-stillness', essentials: essentials('pink-socks', 'reformer-mat') },
      { id: 'class-slow', title: 'Find your slow strength', studioName: 'Sophie James', durationMin: 20, modality: 'Mat Pilates', level: 'All levels', image: ASSETS.curatedStudio, published: true, partnerId: 'partner-light-loom', essentials: essentials('yoga-mat', 'pilates-ball') },
      { id: 'class-2', title: 'A stronger kind of flow', studioName: 'Mia Chen', durationMin: 30, modality: 'Reformer', level: 'Intermediate', image: ASSETS.instructor, published: true, premium: true, partnerId: 'partner-stillness', essentials: essentials('blue-socks', 'reformer-mat') },
      { id: 'class-morning', title: 'Morning mat ritual', studioName: 'Sophie James', durationMin: 12, modality: 'Mat Pilates', level: 'Beginner', image: ASSETS.lifestyle, published: true, premium: true, partnerId: 'partner-light-loom', essentials: essentials('yoga-mat') },
      { id: 'class-3', title: 'The mindful movement edit', studioName: 'Mia Chen', durationMin: 25, modality: 'Reformer', level: 'All levels', image: ASSETS.studioReformer, published: false, partnerId: 'partner-stillness', essentials: essentials('pink-socks') },
    ],
  };
}

export function createFreshDemoState(): SharedDemoState {
  const initial = createInitialDemoState();
  return {
    ...initial,
    activities: [],
    partners: initial.partners.map((p) =>
      p.id === 'partner-form-feeling' ? { ...p, status: 'awaiting_review' } : p
    ),
  };
}
