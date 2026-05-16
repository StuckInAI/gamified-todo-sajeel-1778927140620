import { useState, useCallback } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { Character, Task, GameNotification, TaskPriority } from '@/types';

const DEFAULT_CHARACTER: Character = {
  name: 'Cozy Adventurer',
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  coins: 50,
  outfit: {
    body: '🧸',
    eyes: '✨',
    mouth: '😊',
    hat: null,
    accessory: null,
    outfit: null,
    background: null,
  },
  ownedItems: [],
  tasksCompleted: 0,
  streak: 0,
};

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

function getRewards(priority: TaskPriority): { xp: number; coins: number } {
  switch (priority) {
    case 'high':
      return { xp: 50, coins: 30 };
    case 'medium':
      return { xp: 30, coins: 20 };
    case 'low':
      return { xp: 15, coins: 10 };
    default:
      return { xp: 15, coins: 10 };
  }
}

export function useGameState() {
  const [character, setCharacter] = useLocalStorage<Character>('cozyquest_character', DEFAULT_CHARACTER);
  const [tasks, setTasks] = useLocalStorage<Task[]>('cozyquest_tasks', []);
  const [notifications, setNotifications] = useState<GameNotification[]>([]);

  const addNotification = useCallback((message: string, type: GameNotification['type']) => {
    const notification: GameNotification = {
      id: generateId(),
      message,
      type,
      timestamp: Date.now(),
    };
    setNotifications((prev) => [notification, ...prev]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== notification.id));
    }, 3000);
  }, []);

  const addTask = useCallback(
    (title: string, description: string, priority: TaskPriority, deadline: string, extensionDays: number) => {
      const rewards = getRewards(priority);
      const newTask: Task = {
        id: generateId(),
        title,
        description,
        priority,
        status: 'active',
        deadline,
        extensionDays,
        xpReward: rewards.xp,
        coinReward: rewards.coins,
        createdAt: new Date().toISOString(),
        completedAt: null,
      };
      setTasks((prev) => [newTask, ...prev]);
    },
    [setTasks]
  );

  const completeTask = useCallback(
    (taskId: string) => {
      let earnedXp = 0;
      let earnedCoins = 0;

      setTasks((prev) =>
        prev.map((task) => {
          if (task.id === taskId && task.status === 'active') {
            earnedXp = task.xpReward;
            earnedCoins = task.coinReward;
            return { ...task, status: 'completed' as const, completedAt: new Date().toISOString() };
          }
          return task;
        })
      );

      if (earnedXp > 0) {
        setCharacter((prev) => {
          let newXp = prev.xp + earnedXp;
          let newLevel = prev.level;
          let newXpToNext = prev.xpToNextLevel;
          let leveled = false;

          while (newXp >= newXpToNext) {
            newXp -= newXpToNext;
            newLevel += 1;
            newXpToNext = Math.floor(newXpToNext * 1.3);
            leveled = true;
          }

          if (leveled) {
            setTimeout(() => addNotification(`Level Up! You're now level ${newLevel}! 🎉`, 'levelup'), 500);
          }

          return {
            ...prev,
            xp: newXp,
            level: newLevel,
            xpToNextLevel: newXpToNext,
            coins: prev.coins + earnedCoins,
            tasksCompleted: prev.tasksCompleted + 1,
          };
        });

        addNotification(`+${earnedXp} XP and +${earnedCoins} coins! ✨`, 'xp');
      }
    },
    [setTasks, setCharacter, addNotification]
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
    },
    [setTasks]
  );

  const purchaseItem = useCallback(
    (itemId: string, price: number, itemName: string): boolean => {
      if (character.coins < price) {
        addNotification('Not enough coins! Complete more tasks to earn coins. 💰', 'coin');
        return false;
      }

      if (character.ownedItems.includes(itemId)) {
        addNotification('You already own this item! 🎒', 'coin');
        return false;
      }

      setCharacter((prev) => ({
        ...prev,
        coins: prev.coins - price,
        ownedItems: [...prev.ownedItems, itemId],
      }));

      addNotification(`Purchased ${itemName}! 🛍️`, 'coin');
      return true;
    },
    [character.coins, character.ownedItems, setCharacter, addNotification]
  );

  const equipItem = useCallback(
    (itemId: string, category: 'hat' | 'accessory' | 'outfit' | 'background') => {
      setCharacter((prev) => ({
        ...prev,
        outfit: {
          ...prev.outfit,
          [category]: prev.outfit[category] === itemId ? null : itemId,
        },
      }));
    },
    [setCharacter]
  );

  const updateCharacterName = useCallback(
    (name: string) => {
      setCharacter((prev) => ({ ...prev, name }));
    },
    [setCharacter]
  );

  return {
    character,
    tasks,
    notifications,
    addTask,
    completeTask,
    deleteTask,
    purchaseItem,
    equipItem,
    updateCharacterName,
  };
}
