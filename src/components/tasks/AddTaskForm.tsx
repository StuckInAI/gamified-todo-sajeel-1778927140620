import { useState } from 'react';
import type { TaskPriority } from '@/types';
import Button from '@/components/ui/Button';
import styles from './AddTaskForm.module.css';

type AddTaskFormProps = {
  onAdd: (title: string, description: string, priority: TaskPriority, deadline: string, extensionDays: number) => void;
  onClose: () => void;
};

export default function AddTaskForm({ onAdd, onClose }: AddTaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [deadline, setDeadline] = useState('');
  const [extensionDays, setExtensionDays] = useState(3);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || !deadline) return;
    onAdd(title.trim(), description.trim(), priority, deadline, extensionDays);
    onClose();
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.field}>
        <label className={styles.label}>Quest Name ✏️</label>
        <input
          type="text"
          value={title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
          placeholder="What do you need to do?"
          className={styles.input}
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Description (optional) 📝</label>
        <textarea
          value={description}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
          placeholder="Add some details..."
          className={styles.textarea}
          rows={2}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Difficulty Level 🎯</label>
        <div className={styles.priorityGroup}>
          {(['low', 'medium', 'high'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`${styles.priorityBtn} ${priority === p ? styles.priorityActive : ''} ${styles['priority_' + p]}`}
            >
              {p === 'low' && '🌱 Easy'}
              {p === 'medium' && '🌿 Medium'}
              {p === 'high' && '🔥 Hard'}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.deadlineRow}>
        <div className={styles.field}>
          <label className={styles.label}>Deadline 📅</label>
          <input
            type="date"
            value={deadline}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDeadline(e.target.value)}
            min={today}
            className={styles.input}
            required
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Grace Period 🛡️</label>
          <div className={styles.extensionPicker}>
            <button
              type="button"
              onClick={() => setExtensionDays(Math.max(0, extensionDays - 1))}
              className={styles.stepBtn}
            >
              −
            </button>
            <span className={styles.extensionValue}>{extensionDays} days</span>
            <button
              type="button"
              onClick={() => setExtensionDays(Math.min(14, extensionDays + 1))}
              className={styles.stepBtn}
            >
              +
            </button>
          </div>
        </div>
      </div>

      {deadline && (
        <div className={styles.deadlinePreview}>
          <span>📋 Deadline: <strong>{deadline}</strong></span>
          {extensionDays > 0 && (
            <span>
              🛡️ With grace period: <strong>
                {new Date(
                  new Date(deadline).getTime() + extensionDays * 86400000
                ).toISOString().split('T')[0]}
              </strong>
            </span>
          )}
        </div>
      )}

      <div className={styles.rewardPreview}>
        <span>🎁 Rewards: </span>
        <span>✨ {priority === 'high' ? 50 : priority === 'medium' ? 30 : 15} XP</span>
        <span>🪙 {priority === 'high' ? 30 : priority === 'medium' ? 20 : 10} coins</span>
      </div>

      <div className={styles.actions}>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="primary">Create Quest! 🚀</Button>
      </div>
    </form>
  );
}
