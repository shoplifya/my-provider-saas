/**
 * Date utility functions.
 */

/**
 * Formats a date to ISO string.
 */
export function formatDate(date: Date, format?: string): string {
  if (format === 'date') {
    return date.toISOString().slice(0, 10);
  }
  if (format === 'datetime') {
    return date.toISOString().slice(0, 19).replace('T', ' ');
  }
  return date.toISOString();
}

/**
 * Parses a date string to a Date object.
 */
export function parseDate(dateString: string): Date {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    throw new Error(`Invalid date string: ${dateString}`);
  }
  return date;
}

/**
 * Gets a date range for analytics queries.
 */
export function getDateRange(period: '7d' | '30d' | '90d' | '1y'): { start: Date; end: Date } {
  const end = new Date();
  const start = new Date();

  const periodMap: Record<string, number> = {
    '7d': 7,
    '30d': 30,
    '90d': 90,
    '1y': 365,
  };

  start.setDate(start.getDate() - periodMap[period]);
  return { start, end };
}
