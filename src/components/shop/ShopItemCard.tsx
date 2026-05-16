import type { ShopItem, Character } from '@/types';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import styles from './ShopItemCard.module.css';
import clsx from 'clsx';

type ShopItemCardProps = {
  item: ShopItem;
  character: Character;
  onPurchase: (itemId: string, price: number, name: string) => boolean;
  onEquip: (itemId: string, category: 'hat' | 'accessory' | 'outfit' | 'background') => void;
};

export default function ShopItemCard({ item, character, onPurchase, onEquip }: ShopItemCardProps) {
  const owned = character.ownedItems.includes(item.id);
  const equipped = character.outfit[item.category] === item.id;
  const canAfford = character.coins >= item.price;

  return (
    <Card hover className={clsx(styles.shopCard, equipped && styles.equipped)}>
      <div className={styles.emoji}>{item.emoji}</div>
      <h3 className={styles.name}>{item.name}</h3>
      <p className={styles.description}>{item.description}</p>
      <div className={styles.priceRow}>
        <span className={styles.price}>🪙 {item.price}</span>
        <span className={styles.category}>{item.category}</span>
      </div>
      <div className={styles.action}>
        {!owned && (
          <Button
            size="sm"
            variant={canAfford ? 'primary' : 'ghost'}
            disabled={!canAfford}
            onClick={() => onPurchase(item.id, item.price, item.name)}
            fullWidth
          >
            {canAfford ? 'Buy' : 'Not enough 🪙'}
          </Button>
        )}
        {owned && !equipped && (
          <Button size="sm" variant="secondary" onClick={() => onEquip(item.id, item.category)} fullWidth>
            Equip ✨
          </Button>
        )}
        {owned && equipped && (
          <Button size="sm" variant="ghost" onClick={() => onEquip(item.id, item.category)} fullWidth>
            Unequip
          </Button>
        )}
      </div>
    </Card>
  );
}
