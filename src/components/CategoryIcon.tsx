import { Bike, Dumbbell, Flame, Footprints, Sparkles, Timer } from 'lucide-react';
import type { ActivityCategory } from '../types/activity';

interface CategoryIconProps {
  category: ActivityCategory;
  size?: number;
  className?: string;
}

export function CategoryIcon({ category, size = 18, className }: CategoryIconProps) {
  switch (category) {
    case 'run':
      return <Footprints size={size} className={className} />;
    case 'walk':
      return <Footprints size={size} className={className} />;
    case 'cycle':
      return <Bike size={size} className={className} />;
    case 'strength':
      return <Dumbbell size={size} className={className} />;
    case 'hiit':
      return <Flame size={size} className={className} />;
    case 'yoga':
      return <Sparkles size={size} className={className} />;
    default:
      return <Timer size={size} className={className} />;
  }
}
