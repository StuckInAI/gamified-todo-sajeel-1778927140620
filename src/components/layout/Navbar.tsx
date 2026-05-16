import { NavLink } from 'react-router-dom';
import { Home, ListTodo, User, ShoppingBag } from 'lucide-react';
import type { Character } from '@/types';
import { getXpPercentage } from '@/lib/utils';
import styles from './Navbar.module.css';
import clsx from 'clsx';

type NavbarProps = {
  character: Character;
};

export default function Navbar({ character }: NavbarProps) {
  const xpPercent = getXpPercentage(character.xp, character.xpToNextLevel);

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>🌟</span>
          <span className={styles.title}>Cozy Quest</span>
        </div>

        <div className={styles.links}>
          <NavLink to="/" className={({ isActive }) => clsx(styles.link, isActive && styles.linkActive)}>
            <Home size={18} />
            <span>Home</span>
          </NavLink>
          <NavLink to="/tasks" className={({ isActive }) => clsx(styles.link, isActive && styles.linkActive)}>
            <ListTodo size={18} />
            <span>Tasks</span>
          </NavLink>
          <NavLink to="/character" className={({ isActive }) => clsx(styles.link, isActive && styles.linkActive)}>
            <User size={18} />
            <span>Character</span>
          </NavLink>
          <NavLink to="/shop" className={({ isActive }) => clsx(styles.link, isActive && styles.linkActive)}>
            <ShoppingBag size={18} />
            <span>Shop</span>
          </NavLink>
        </div>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statIcon}>⭐</span>
            <span className={styles.statLabel}>Lv.{character.level}</span>
          </div>
          <div className={styles.xpBarContainer}>
            <div className={styles.xpBar} style={{ width: `${xpPercent}%` }} />
          </div>
          <div className={styles.statItem}>
            <span className={styles.statIcon}>🪙</span>
            <span className={styles.statLabel}>{character.coins}</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
