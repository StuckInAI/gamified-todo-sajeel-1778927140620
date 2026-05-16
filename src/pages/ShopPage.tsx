import { useState } from 'react';
import type { Character, Task } from '@/types';
import { SHOP_ITEMS } from '@/lib/shopData';
import ShopItemCard from '@/components/shop/ShopItemCard';
import styles from './ShopPage.module.css';
import clsx from 'clsx';

type GameStateType = {
  character: Character;
  tasks: Task[];
  purchaseItem: (itemId: string, price: number, name: string) => boolean;
  equipItem: (itemId: string, category: 'hat' | 'accessory' | 'outfit' | 'background') => void;
};

type ShopPageProps = {
  gameState: GameStateType;
};

type CategoryFilter = 'all' | 'hat' | 'accessory' | 'outfit' | 'background';

export default function ShopPage({ gameState }: ShopPageProps) {
  const { character, purchaseItem, equipItem } = gameState;
  const [category, setCategory] = useState<CategoryFilter>('all');

  const filteredItems = SHOP_ITEMS.filter((item) => {
    if (category === 'all') return true;
    return item.category === category;
  });

  const categories: { key: CategoryFilter; label: string; emoji: string }[] = [
    { key: 'all', label: 'All', emoji: '🏪' },
    { key: 'hat', label: 'Hats', emoji: '🎩' },
    { key: 'accessory', label: 'Accessories', emoji: '✨' },
    { key: 'outfit', label: 'Outfits', emoji: '👗' },
    { key: 'background', label: 'Backgrounds', emoji: '🖼️' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>🏪 Cozy Shop</h1>
          <p className={styles.subtitle}>Spend your hard-earned coins on cute gear!</p>
        </div>
        <div className={styles.balance}>
          <span className={styles.balanceIcon}>🪙</span>
          <span className={styles.balanceAmount}>{character.coins}</span>
        </div>
      </div>

      <div className={styles.categories}>
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setCategory(cat.key)}
            className={clsx(styles.categoryBtn, category === cat.key && styles.categoryActive)}
          >
            <span>{cat.emoji}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filteredItems.map((item) => (
          <ShopItemCard
            key={item.id}
            item={item}
            character={character}
            onPurchase={purchaseItem}
            onEquip={equipItem}
          />
        ))}
      </div>
    </div>
  );
}
