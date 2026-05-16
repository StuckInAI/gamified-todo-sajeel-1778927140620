import type { Character, GameNotification } from '@/types';
import Navbar from '@/components/layout/Navbar';
import NotificationToast from '@/components/ui/NotificationToast';
import styles from './Layout.module.css';

type LayoutProps = {
  children: React.ReactNode;
  character: Character;
  notifications: GameNotification[];
};

export default function Layout({ children, character, notifications }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <Navbar character={character} />
      <main className={styles.main}>
        {children}
      </main>
      <div className={styles.toastContainer}>
        {notifications.map((n) => (
          <NotificationToast key={n.id} notification={n} />
        ))}
      </div>
    </div>
  );
}
