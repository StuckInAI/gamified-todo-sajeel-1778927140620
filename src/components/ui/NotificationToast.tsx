import type { GameNotification } from '@/types';
import styles from './NotificationToast.module.css';
import clsx from 'clsx';

type NotificationToastProps = {
  notification: GameNotification;
};

export default function NotificationToast({ notification }: NotificationToastProps) {
  return (
    <div className={clsx(styles.toast, styles[notification.type])}>
      <span className={styles.message}>{notification.message}</span>
    </div>
  );
}
