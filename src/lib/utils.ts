export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getEffectiveDeadline(deadline: string, extensionDays: number): Date {
  const d = new Date(deadline);
  d.setDate(d.getDate() + extensionDays);
  return d;
}

export function getDaysRemaining(deadline: string, extensionDays: number): number {
  const effective = getEffectiveDeadline(deadline, extensionDays);
  const now = new Date();
  const diff = effective.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getDeadlineStatus(deadline: string, extensionDays: number): 'safe' | 'warning' | 'danger' | 'extension' | 'overdue' {
  const now = new Date();
  const deadlineDate = new Date(deadline);
  const effectiveDate = getEffectiveDeadline(deadline, extensionDays);
  const daysToDeadline = Math.ceil((deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  const daysToEffective = Math.ceil((effectiveDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (daysToEffective < 0) return 'overdue';
  if (daysToDeadline < 0 && daysToEffective >= 0) return 'extension';
  if (daysToDeadline <= 2) return 'danger';
  if (daysToDeadline <= 5) return 'warning';
  return 'safe';
}

export function getXpPercentage(xp: number, xpToNext: number): number {
  if (xpToNext <= 0) return 100;
  return Math.min(100, Math.round((xp / xpToNext) * 100));
}
