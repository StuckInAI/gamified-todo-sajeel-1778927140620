import styles from './ProgressBar.module.css';
import clsx from 'clsx';

type ProgressBarProps = {
  value: number;
  max: number;
  color?: 'xp' | 'primary' | 'secondary';
  label?: string;
  showText?: boolean;
};

export default function ProgressBar({ value, max, color = 'xp', label, showText = true }: ProgressBarProps) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  return (
    <div className={styles.wrapper}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.track}>
        <div
          className={clsx(styles.fill, styles[color])}
          style={{ width: `${percent}%` }}
        />
      </div>
      {showText && (
        <span className={styles.text}>{value}/{max}</span>
      )}
    </div>
  );
}
