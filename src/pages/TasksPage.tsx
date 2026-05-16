import { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import type { Character, Task, TaskPriority } from '@/types';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import TaskCard from '@/components/tasks/TaskCard';
import AddTaskForm from '@/components/tasks/AddTaskForm';
import styles from './TasksPage.module.css';
import clsx from 'clsx';

type GameStateType = {
  character: Character;
  tasks: Task[];
  addTask: (title: string, description: string, priority: TaskPriority, deadline: string, extensionDays: number) => void;
  completeTask: (id: string) => void;
  deleteTask: (id: string) => void;
};

type TasksPageProps = {
  gameState: GameStateType;
};

type FilterType = 'all' | 'active' | 'completed';

export default function TasksPage({ gameState }: TasksPageProps) {
  const { tasks, addTask, completeTask, deleteTask } = gameState;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return task.status === 'active';
    if (filter === 'completed') return task.status === 'completed';
    return true;
  });

  const activeCount = tasks.filter((t) => t.status === 'active').length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>📜 Quest Board</h1>
          <p className={styles.subtitle}>
            {activeCount} active · {completedCount} completed
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} variant="primary" size="lg">
          <Plus size={18} /> New Quest
        </Button>
      </div>

      <div className={styles.filters}>
        <Filter size={16} />
        {(['all', 'active', 'completed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={clsx(styles.filterBtn, filter === f && styles.filterActive)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className={styles.taskList}>
        {filteredTasks.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyEmoji}>🗺️</span>
            <h3>No quests here!</h3>
            <p>{filter === 'all' ? 'Create your first quest to get started!' : `No ${filter} quests found.`}</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={completeTask}
              onDelete={deleteTask}
            />
          ))
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="✨ New Quest">
        <AddTaskForm onAdd={addTask} onClose={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
}
