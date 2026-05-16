import { SHOP_ITEMS } from '@/lib/shopData';
import type { CharacterOutfit } from '@/types';
import styles from './CharacterAvatar.module.css';
import clsx from 'clsx';

type CharacterAvatarProps = {
  outfit: CharacterOutfit;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
};

function getItemEmoji(itemId: string | null): string | null {
  if (!itemId) return null;
  const item = SHOP_ITEMS.find((i) => i.id === itemId);
  return item ? item.emoji : null;
}

export default function CharacterAvatar({ outfit, size = 'md', animated = true }: CharacterAvatarProps) {
  const bgEmoji = getItemEmoji(outfit.background);
  const hatEmoji = getItemEmoji(outfit.hat);
  const accEmoji = getItemEmoji(outfit.accessory);
  const outfitEmoji = getItemEmoji(outfit.outfit);

  return (
    <div className={clsx(styles.avatarWrapper, styles[size], animated && styles.animated)}>
      {bgEmoji && <div className={styles.background}>{bgEmoji}</div>}
      <div className={styles.character}>
        {hatEmoji && <div className={styles.hat}>{hatEmoji}</div>}
        <div className={styles.body}>{outfit.body}</div>
        {outfitEmoji && <div className={styles.outfit}>{outfitEmoji}</div>}
        {accEmoji && <div className={styles.accessory}>{accEmoji}</div>}
      </div>
    </div>
  );
}
