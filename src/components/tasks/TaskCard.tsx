import { Check, Trash2, Clock, AlertTriangle, Shield } from 'lucide-react';
import type { Task } from '@/types';
import { formatDate, getDeadlineStatus, getDaysRemaining, getEffectiveDeadline } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import styles from './TaskCard.module.css';
import clsx from 'clsx';

type TaskCardProps = {
  task: Task;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
};

const PRIORITY_CONFIG = {
  low: { label: '🌱 Easy', className: 'priorityLow' },
  medium: { label: '🌿 Medium', className: 'priorityMedium' },
  high: { label: '🔥 Hard', className: 'priorityHigh' },
};

export default function TaskCard({ task, onComplete, onDelete }: TaskCardProps) {
  const isCompleted = task.status === 'completed';
  const deadlineStatus = isCompleted ? 'safe' : getDeadlineStatus(task.deadline, task.extensionDays);
  const daysRemaining = getDaysRemaining(task.deadline, task.extensionDays);
  const effectiveDate = getEffectiveDeadline(task.deadline, task.extensionDays);
  const priorityInfo = PRIORITY_CONFIG[task.priority];

  return (
    <Card hover={!isCompleted} className={clsx(styles.taskCard, isCompleted && styles.completed)}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          {!isCompleted && (
            <button
              className={styles.checkBtn}
              onClick={() => onComplete(task.id)}
              aria-label="Complete task"
            >
              <Check size={16} />
            </button>
          )}
          {isCompleted && <span className={styles.completedCheck}>✅</span>}
          <h3 className={clsx(styles.title, isCompleted && styles.titleDone)}>{task.title}</h3>
        </div>
        <div className={styles.actions}>
          <span className={clsx(styles.priority, styles[priorityInfo.className])}>
            {priorityInfo.label}
          </span>
          <button className={styles.deleteBtn} onClick={() => onDelete(task.id)} aria-label="Delete task">
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {task.description && (
        <p className={styles.description}>{task.description}</p>
      )}

      <div className={styles.footer}>
        <div className={styles.deadlineInfo}>
          <div className={clsx(styles.deadlineBadge, styles[deadlineStatus])}>
            {deadlineStatus === 'overdue' && <AlertTriangle size={12} />}
            {deadlineStatus === 'extension' && <Shield size={12} />}
            {deadlineStatus !== 'overdue' && deadlineStatus !== 'extension' && <Clock size={12} />}
            <span>
              {isCompleted
                ? 'Completed!'
                : deadlineStatus === 'overdue'
                ? 'Overdue'
                : deadlineStatus === 'extension'
                ? `Grace period (${Math.abs(daysRemaining)}d left)`
                : `${daysRemaining}d remaining`}
            </span>
          </div>
          {!isCompleted && (
            <span className={styles.dateLabel}>
              Due: {formatDate(task.deadline)}
              {task.extensionDays > 0 && (
                <span className={styles.extension}>
                  {' '}(+{task.extensionDays}d → {formatDate(effectiveDate.toISOString())})
                </span>
              )}
            </span>
          )}
        </div>

        <div className={styles.rewards}>
          <span className={styles.reward}>✨ {task.xpReward} XP</span>
          <span className={styles.reward}>🪙 {task.coinReward}</span>
        </div>
      </div>
    </Card>
  );
}
