export type TaskPriority = 'low' | 'medium' | 'high';

export type TaskStatus = 'active' | 'completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  deadline: string; // ISO date string
  extensionDays: number;
  xpReward: number;
  coinReward: number;
  createdAt: string;
  completedAt: string | null;
}

export interface CharacterOutfit {
  body: string;
  eyes: string;
  mouth: string;
  hat: string | null;
  accessory: string | null;
  outfit: string | null;
  background: string | null;
}

export interface ShopItem {
  id: string;
  name: string;
  category: 'hat' | 'accessory' | 'outfit' | 'background';
  price: number;
  emoji: string;
  description: string;
}

export interface Character {
  name: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  coins: number;
  outfit: CharacterOutfit;
  ownedItems: string[];
  tasksCompleted: number;
  streak: number;
}

export interface GameState {
  character: Character;
  tasks: Task[];
  notifications: GameNotification[];
}

export interface GameNotification {
  id: string;
  message: string;
  type: 'xp' | 'coin' | 'levelup' | 'achievement';
  timestamp: number;
}
