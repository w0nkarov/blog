export const formatDate = (date: Date): string => date.toISOString().slice(0, 10);

/** Minutes at 200 words per minute, never below one. */
export function readingTime(markdown: string): number {
  return Math.max(1, Math.ceil(markdown.split(/\s+/).filter(Boolean).length / 200));
}
