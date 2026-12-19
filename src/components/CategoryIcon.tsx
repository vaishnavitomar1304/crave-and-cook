import React from 'react';
import {
  Flame,
  Coffee,
  Utensils,
  ChefHat,
  Leaf,
  Sprout,
  HeartPulse,
  Pizza,
  Soup,
  Citrus,
  Globe,
  CakeSlice,
  Cookie,
  Sandwich,
  Sparkles,
  GlassWater,
  Dumbbell,
  Salad,
  Zap,
  Wallet,
  Smile,
  PartyPopper,
  WheatOff,
  Snowflake,
  IceCreamCone,
  Martini,
  Croissant,
  Cake,
  Beef,
  Fish,
  Drumstick,
} from 'lucide-react';
import type {CategoryItem} from '../data/categories';

interface CategoryIconProps {
  iconKey: CategoryItem['iconKey'];
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  iconKey,
  className = 'h-4 w-4',
}) => {
  switch (iconKey) {
    case 'flame':
      return <Flame className={className} />;
    case 'coffee':
      return <Coffee className={className} />;
    case 'utensils':
      return <Utensils className={className} />;
    case 'chef-hat':
      return <ChefHat className={className} />;
    case 'leaf':
      return <Leaf className={className} />;
    case 'sprout':
      return <Sprout className={className} />;
    case 'heart-pulse':
      return <HeartPulse className={className} />;
    case 'pizza':
      return <Pizza className={className} />;
    case 'soup':
      return <Soup className={className} />;
    case 'citrus':
      return <Citrus className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'cake':
      return <CakeSlice className={className} />;
    case 'cupcake':
      return <Cake className={className} />;
    case 'cookie':
      return <Cookie className={className} />;
    case 'sandwich':
      return <Sandwich className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'glass':
      return <GlassWater className={className} />;
    case 'dumbbell':
      return <Dumbbell className={className} />;
    case 'salad':
      return <Salad className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'wallet':
      return <Wallet className={className} />;
    case 'smile':
      return <Smile className={className} />;
    case 'party':
      return <PartyPopper className={className} />;
    case 'wheat-off':
      return <WheatOff className={className} />;
    case 'snowflake':
      return <Snowflake className={className} />;
    case 'ice-cream':
      return <IceCreamCone className={className} />;
    case 'martini':
      return <Martini className={className} />;
    case 'croissant':
      return <Croissant className={className} />;
    case 'beef':
      return <Beef className={className} />;
    case 'fish':
      return <Fish className={className} />;
    case 'drumstick':
      return <Drumstick className={className} />;
    default:
      return <ChefHat className={className} />;
  }
};
