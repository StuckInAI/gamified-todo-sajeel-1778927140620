import { Star, Zap, Target, Trophy } from 'lucide-react';
import type { Character, Task } from '@/types';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import CharacterAvatar from '@/components/character/CharacterAvatar';
import TaskCard from '@/components/tasks/TaskCard';
import styles from './DashboardPage.module.css';

type GameStateType = {
  character: Character;
  tasks: Task[];
  completeTask: (id: string) => void;
  deleteTask: (id: string) => void;
};

type DashboardPageProps = {
  gameState: GameStateType;
};

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getMotivation(tasksCompleted: number, level: number): string {
  if (tasksCompleted === 0) return 'Start your first quest to begin your adventure! 🌟';
  if (level < 3) return 'You\'re doing amazing! Keep going, adventurer! 💪';
  if (level < 5) return 'Wow, look at you grow! You\'re becoming a legend! ⭐';
  if (level < 10) return 'Incredible progress! You\'re a productivity hero! 🦸';
  return 'You\'re absolutely unstoppable! The world is yours! 👑';
}

export default function DashboardPage({ gameState }: DashboardPageProps) {
  const { character, tasks, completeTask, deleteTask } = gameState;
  const activeTasks = tasks.filter((t) => t.status === 'active').slice(0, 3);
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <div className={styles.dashboard}>
      <section className={styles.greeting}>
        <div className={styles.greetingText}>
          <h1 className={styles.greetingTitle}>
            {getGreeting()}, {character.name}! 🌸
          </h1>
          <p className={styles.motivation}>
            {getMotivation(character.tasksCompleted, character.level)}
          </p>
        </div>
        <CharacterAvatar outfit={character.outfit} size="lg" />
      </section>

      <section className={styles.statsRow}>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}><Star size={24} color="#FFD700" /></div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>Level {character.level}</span>
            <ProgressBar value={character.xp} max={character.xpToNextLevel} color="xp" />
          </div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}><Zap size={24} color="#7B68EE" /></div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{character.xp} / {character.xpToNextLevel} XP</span>
            <span className={styles.statLabel}>Experience</span>
          </div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}><Target size={24} color="#F4A261" /></div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>🪙 {character.coins}</span>
            <span className={styles.statLabel}>Coins</span>
          </div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}><Trophy size={24} color="#2A9D8F" /></div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{completedCount} done</span>
            <span className={styles.statLabel}>Quests Completed</span>
          </div>
        </Card>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>🗡️ Active Quests</h2>
        {activeTasks.length === 0 ? (
          <Card padding="lg">
            <div className={styles.empty}>
              <span className={styles.emptyEmoji}>🌿</span>
              <p>No active quests right now. Add a new one to start earning rewards!</p>
            </div>
          </Card>
        ) : (
          <div className={styles.taskList}>
            {activeTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={completeTask}
                onDelete={deleteTask}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
