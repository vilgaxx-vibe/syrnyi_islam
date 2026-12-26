import {
  Croissant,
  Beef,
  Package,
  Snowflake,
  Leaf,
  SprayCan,
} from 'lucide-react';
import { CategoryId } from '../types';

interface CategoryIconProps {
  category: CategoryId;
  className?: string;
}

export function CategoryIcon({
  category,
  className = 'w-4 h-4',
}: CategoryIconProps) {
  switch (category) {
    case 'cheese':
      return <Croissant className={className} aria-hidden="true" />;
    case 'meat':
      return <Beef className={className} aria-hidden="true" />;
    case 'grocery':
      return <Package className={className} aria-hidden="true" />;
    case 'frozen':
      return <Snowflake className={className} aria-hidden="true" />;
    case 'produce':
      return <Leaf className={className} aria-hidden="true" />;
    case 'household':
      return <SprayCan className={className} aria-hidden="true" />;
  }
}
