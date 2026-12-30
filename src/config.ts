// Alles Persönliche steht hier. Ändern, speichern, fertig.
export const site = {
  /** Dein Name oder Handle */
  handle: 'w0nka',
  tagline: 'i break things and write about it.',
  /** Kurzbeschreibung für Suchmaschinen und Link-Vorschauen */
  description: 'security writeups and notes.',
  /** Sprache der Seite: 'en' oder 'de' */
  lang: 'en',
  /** Icons unten links. Ohne href ist das Icon nur zu sehen, nicht klickbar. */
  links: [
    { icon: 'x', href: 'https://x.com/w0nkarov' },
    { icon: 'github', href: 'https://github.com/w0nkarov' },
  ] as { icon: 'x' | 'github'; href?: string }[],
  projects: [] as { name: string; description: string; href?: string }[],
  // Beispiel: projects: [{ name: 'mein-tool', description: 'was es tut', href: 'https://...' }],
  /** Eigene CVEs, neueste zuerst. href kann auf das Writeup oder den offiziellen Eintrag zeigen. */
  cves: [] as { id: string; description: string; href?: string }[],
  // Beispiel: cves: [{ id: 'CVE-JJJJ-NNNNN', description: 'Produkt: was kaputt war', href: 'https://...' }],
};
