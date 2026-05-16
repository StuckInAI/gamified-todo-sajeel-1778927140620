import { useState } from 'react';
import { Edit3 } from 'lucide-react';
import type { Character, Task } from '@/types';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import CharacterAvatar from '@/components/character/CharacterAvatar';
import { SHOP_ITEMS } from '@/lib/shopData';
import styles from './CharacterPage.module.css';

type GameStateType = {
  character: Character;
  tasks: Task[];
  equipItem: (itemId: string, category: 'hat' | 'accessory' | 'outfit' | 'background') => void;
  updateCharacterName: (name: string) => void;
};

type CharacterPageProps = {
  gameState: GameStateType;
};

export default function CharacterPage({ gameState }: CharacterPageProps) {
  const { character, equipItem, updateCharacterName } = gameState;
  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(character.name);

  const ownedItems = SHOP_ITEMS.filter((item) => character.ownedItems.includes(item.id));

  const handleSaveName = () => {
    if (nameInput.trim()) {
      updateCharacterName(nameInput.trim());
    }
    setIsEditing(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>👤 My Character</h1>
      </div>

      <div className={styles.content}>
        <Card padding="lg" className={styles.profileCard}>
          <CharacterAvatar outfit={character.outfit} size="xl" />

          <div className={styles.nameSection}>
            {isEditing ? (
              <div className={styles.nameEdit}>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNameInput(e.target.value)}
                  className={styles.nameInput}
                  maxLength={20}
                />
                <Button size="sm" onClick={handleSaveName}>Save</Button>
              </div>
            ) : (
              <div className={styles.nameDisplay}>
                <h2 className={styles.characterName}>{character.name}</h2>
                <button className={styles.editBtn} onClick={() => setIsEditing(true)}>
                  <Edit3 size={14} />
                </button>
              </div>
            )}
          </div>

          <div className={styles.levelBadge}>⭐ Level {character.level}</div>

          <ProgressBar
            value={character.xp}
            max={character.xpToNextLevel}
            color="xp"
            label="XP"
          />

          <div className={styles.statsGrid}>
            <div className={styles.miniStat}>
              <span className={styles.miniStatIcon}>🪙</span>
              <span className={styles.miniStatValue}>{character.coins}</span>
              <span className={styles.miniStatLabel}>Coins</span>
            </div>
            <div className={styles.miniStat}>
              <span className={styles.miniStatIcon}>✅</span>
              <span className={styles.miniStatValue}>{character.tasksCompleted}</span>
              <span className={styles.miniStatLabel}>Completed</span>
            </div>
            <div className={styles.miniStat}>
              <span className={styles.miniStatIcon}>🎒</span>
              <span className={styles.miniStatValue}>{character.ownedItems.length}</span>
              <span className={styles.miniStatLabel}>Items</span>
            </div>
          </div>
        </Card>

        <div className={styles.inventorySection}>
          <h2 className={styles.sectionTitle}>🎒 Inventory</h2>
          {ownedItems.length === 0 ? (
            <Card padding="lg">
              <div className={styles.empty}>
                <span className={styles.emptyEmoji}>🛒</span>
                <p>No items yet! Visit the shop to get some cool gear!</p>
              </div>
            </Card>
          ) : (
            <div className={styles.inventoryGrid}>
              {ownedItems.map((item) => {
                const isEquipped = character.outfit[item.category] === item.id;
                return (
                  <Card key={item.id} hover className={styles.inventoryItem}>
                    <span className={styles.itemEmoji}>{item.emoji}</span>
                    <span className={styles.itemName}>{item.name}</span>
                    <Button
                      size="sm"
                      variant={isEquipped ? 'ghost' : 'secondary'}
                      onClick={() => equipItem(item.id, item.category)}
                    >
                      {isEquipped ? 'Unequip' : 'Equip'}
                    </Button>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
