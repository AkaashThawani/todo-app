/**
 * Format a date as a relative time string (e.g., "2 hours ago", "yesterday")
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return 'just now';
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} ${diffInMinutes === 1 ? 'minute' : 'minutes'} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} ${diffInHours === 1 ? 'hour' : 'hours'} ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) {
    return 'yesterday';
  }
  if (diffInDays < 7) {
    return `${diffInDays} days ago`;
  }

  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return `${diffInWeeks} ${diffInWeeks === 1 ? 'week' : 'weeks'} ago`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} ${diffInMonths === 1 ? 'month' : 'months'} ago`;
  }

  const diffInYears = Math.floor(diffInDays / 365);
  return `${diffInYears} ${diffInYears === 1 ? 'year' : 'years'} ago`;
}

/**
 * Format a date string as a readable date (e.g., "Dec 3, 2025")
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Format a date string with time (e.g., "Dec 3, 2025 at 3:30 PM")
 */
export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Parse date string to local date (without timezone conversion)
 */
function parseLocalDate(dateString: string): Date {
  // For date-only strings like "2025-12-03", parse them as local dates
  const parts = dateString.split('-');
  if (parts.length === 3) {
    const year = parseInt(parts[0]);
    const month = parseInt(parts[1]) - 1; // Month is 0-indexed
    const day = parseInt(parts[2]);
    return new Date(year, month, day);
  }
  return new Date(dateString);
}

/**
 * Get today's date with time set to midnight (local timezone)
 */
function getTodayLocal(): Date {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

/**
 * Check if a todo is overdue (past due date and not completed)
 */
export function isOverdue(dueDate: string | undefined, completed: boolean): boolean {
  if (!dueDate || completed) {
    return false;
  }

  const due = parseLocalDate(dueDate);
  due.setHours(0, 0, 0, 0);
  const today = getTodayLocal();

  return due < today;
}

/**
 * Calculate how many days a task is overdue
 */
export function getDaysOverdue(dueDate: string): number {
  const due = parseLocalDate(dueDate);
  due.setHours(0, 0, 0, 0);
  const today = getTodayLocal();

  const diffInMs = today.getTime() - due.getTime();
  return Math.floor(diffInMs / (1000 * 60 * 60 * 24));
}

/**
 * Get the urgency status of a due date
 * @returns 'safe' (3+ days), 'warning' (1-2 days), 'urgent' (today), or 'overdue'
 */
export function getDueDateStatus(
  dueDate: string | undefined,
  completed: boolean
): 'safe' | 'warning' | 'urgent' | 'overdue' | null {
  if (!dueDate || completed) {
    return null;
  }

  const due = parseLocalDate(dueDate);
  due.setHours(0, 0, 0, 0);
  const today = getTodayLocal();

  const diffInMs = due.getTime() - today.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays < 0) {
    return 'overdue';
  } else if (diffInDays === 0) {
    return 'urgent';
  } else if (diffInDays <= 2) {
    return 'warning';
  } else {
    return 'safe';
  }
}

/**
 * Format due date with relative context (e.g., "Due in 3 days", "Due today", "Overdue by 2 days")
 */
export function formatDueDate(dueDate: string, completed: boolean): string {
  const status = getDueDateStatus(dueDate, completed);

  if (status === 'overdue') {
    const daysOverdue = getDaysOverdue(dueDate);
    return `Overdue by ${daysOverdue} ${daysOverdue === 1 ? 'day' : 'days'}`;
  }

  const due = parseLocalDate(dueDate);
  due.setHours(0, 0, 0, 0);
  const today = getTodayLocal();

  const diffInMs = due.getTime() - today.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) {
    return 'Due today';
  } else if (diffInDays === 1) {
    return 'Due tomorrow';
  } else if (diffInDays <= 7) {
    return `Due in ${diffInDays} days`;
  } else {
    return `Due ${formatDate(dueDate)}`;
  }
}
