export type Perspective = 'admin' | 'studio' | 'user';

export type AdminTab = 'overview' | 'partners' | 'content' | 'orders' | 'attribution' | 'settings';
export type StudioTab = 'overview' | 'profile' | 'instructors' | 'content' | 'referrals' | 'reports' | 'schedule' | 'orders';
export type UserTab = 'explore' | 'sessions' | 'orders';

export type PartnerStatus = 'awaiting_review' | 'approved';

export interface PartnerStudio {
  id: string;
  name: string;
  location: string;
  specialty: string;
  status: PartnerStatus;
  image: string;
  classesPerWeek: number;
  featured?: boolean;
  description?: string;
}

export interface MovementClass {
  id: string;
  title: string;
  studioName: string;
  durationMin: number;
  modality: string;
  level: string;
  image: string;
  published: boolean;
  premium?: boolean;
  essentials?: { name: string; variant: string; image: string }[];
}

export interface DemoProduct {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  image: string;
}

export interface ActivityEntry {
  id: string;
  title: string;
  detail: string;
  perspective: Perspective;
  timestampLabel: string;
}

export interface WeeklyBarPoint {
  day: string;
  heightPct: number;
  isPeak?: boolean;
}

export interface SharedDemoState {
  demoOrders: number;
  demoSessionsCompleted: number;
  partners: PartnerStudio[];
  classes: MovementClass[];
  activities: ActivityEntry[];
}

