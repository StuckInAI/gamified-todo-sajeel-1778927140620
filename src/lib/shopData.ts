import type { ShopItem } from '@/types';

export const SHOP_ITEMS: ShopItem[] = [
  // Hats
  { id: 'hat_crown', name: 'Golden Crown', category: 'hat', price: 80, emoji: '👑', description: 'A shiny crown fit for productivity royalty!' },
  { id: 'hat_wizard', name: 'Wizard Hat', category: 'hat', price: 60, emoji: '🧙', description: 'Channel your inner magic!' },
  { id: 'hat_flower', name: 'Flower Crown', category: 'hat', price: 40, emoji: '🌸', description: 'A delicate crown of spring flowers' },
  { id: 'hat_party', name: 'Party Hat', category: 'hat', price: 30, emoji: '🥳', description: 'Every task is a celebration!' },
  { id: 'hat_cowboy', name: 'Cowboy Hat', category: 'hat', price: 50, emoji: '🤠', description: 'Yeehaw! Wrangle those tasks!' },
  { id: 'hat_beret', name: 'Artist Beret', category: 'hat', price: 45, emoji: '🎨', description: 'For the creative soul' },

  // Accessories
  { id: 'acc_glasses', name: 'Cool Shades', category: 'accessory', price: 35, emoji: '😎', description: 'Look cool while being productive' },
  { id: 'acc_bow', name: 'Cute Bow', category: 'accessory', price: 25, emoji: '🎀', description: 'A sweet little bow' },
  { id: 'acc_star', name: 'Star Wand', category: 'accessory', price: 70, emoji: '⭐', description: 'Wave away procrastination!' },
  { id: 'acc_shield', name: 'Task Shield', category: 'accessory', price: 90, emoji: '🛡️', description: 'Protection against overwhelm' },
  { id: 'acc_music', name: 'Music Notes', category: 'accessory', price: 30, emoji: '🎵', description: 'Work to your own beat' },
  { id: 'acc_butterfly', name: 'Butterfly Friend', category: 'accessory', price: 55, emoji: '🦋', description: 'A little buddy to keep you company' },

  // Outfits
  { id: 'outfit_hero', name: 'Hero Cape', category: 'outfit', price: 100, emoji: '🦸', description: 'You ARE the hero of your story!' },
  { id: 'outfit_cozy', name: 'Cozy Sweater', category: 'outfit', price: 45, emoji: '🧶', description: 'Warm and productive vibes' },
  { id: 'outfit_space', name: 'Space Suit', category: 'outfit', price: 120, emoji: '🚀', description: 'Reach for the stars!' },
  { id: 'outfit_fairy', name: 'Fairy Wings', category: 'outfit', price: 85, emoji: '🧚', description: 'Flutter through your tasks' },
  { id: 'outfit_ninja', name: 'Ninja Outfit', category: 'outfit', price: 75, emoji: '🥷', description: 'Stealthily check off tasks' },

  // Backgrounds
  { id: 'bg_forest', name: 'Enchanted Forest', category: 'background', price: 60, emoji: '🌲', description: 'A magical forest setting' },
  { id: 'bg_beach', name: 'Sunny Beach', category: 'background', price: 60, emoji: '🏖️', description: 'Tropical productivity paradise' },
  { id: 'bg_stars', name: 'Starry Night', category: 'background', price: 70, emoji: '🌌', description: 'Work under the stars' },
  { id: 'bg_garden', name: 'Cozy Garden', category: 'background', price: 50, emoji: '🌻', description: 'A peaceful garden retreat' },
  { id: 'bg_clouds', name: 'Cloud Kingdom', category: 'background', price: 80, emoji: '☁️', description: 'Float above it all' },
  { id: 'bg_aurora', name: 'Northern Lights', category: 'background', price: 100, emoji: '🌈', description: 'Dance with the aurora' },
];
