export type Perspective = 'admin' | 'studio' | 'user';

export type AdminTab = 'overview' | 'partners' | 'content' | 'orders' | 'attribution' | 'settings';
export type StudioTab = 'overview' | 'profile' | 'instructors' | 'content' | 'referrals' | 'reports';
export type UserTab = 'discover' | 'move' | 'studios' | 'shop' | 'you';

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
  partnerId?: string;
}

export interface DemoProduct {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  image: string;
  price: number;
  category: 'Grip socks' | 'Mats & towels' | 'Equipment';
  description: string;
}

export interface ActivityEntry {
  id: string;
  title: string;
  detail: string;
  perspective: Perspective;
  timestampLabel: string;
  source?: string;
  orderId?: string;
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
  orders: DemoOrder[];
  completedSessionIds: string[];
  savedIds: string[];
  cart: CartItem[];
  member: MemberPreferences;
  premiumAccess: boolean;
}

export interface MemberPreferences { name: string; area: string; style: string; reminders: boolean; }
export interface CartItem { productId: string; quantity: number; size: string; source: string; }
export type OrderStatus = 'Confirmed' | 'Preparing' | 'Dispatched';
export interface DemoOrder { id: string; createdAt: string; items: CartItem[]; total: number; source: string; status: OrderStatus; }
