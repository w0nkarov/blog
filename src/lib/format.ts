const german: Record<string, string> = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };

/** Turns a tag into a URL-safe name. "C", "C++" and "C#" stay distinct. */
export function slugify(input: string): string {
  const slug = input
    .toLowerCase()
    .normalize('NFC')
    .replace(/[äöüß]/g, (c) => german[c])
    .replace(/\+/g, ' plus ')
    .replace(/#/g, ' sharp ')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  // Scripts without a Latin form fall back to their code points.
  return slug || [...input.trim()].map((c) => c.codePointAt(0)!.toString(16)).join('-') || 'tag';
}

export const formatDate = (date: Date): string => date.toISOString().slice(0, 10);

/** Minutes at 200 words per minute, never below one. */
export function readingTime(markdown: string): number {
  return Math.max(1, Math.ceil(markdown.split(/\s+/).filter(Boolean).length / 200));
}
