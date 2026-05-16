import clsx from 'clsx';
import styles from './Card.module.css';

type CardProps = {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  hover?: boolean;
};

export default function Card({ children, className, padding = 'md', hover = false }: CardProps) {
  return (
    <div className={clsx(styles.card, styles[padding], hover && styles.hover, className)}>
      {children}
    </div>
  );
}
