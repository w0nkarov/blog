// Alles Persönliche steht hier. Ändern, speichern, fertig.
export const site = {
  /** Dein Name oder Handle */
  handle: 'w0nka',
  tagline: 'i break things and write about it.',
  /** Kurzbeschreibung für Suchmaschinen und Link-Vorschauen */
  description: 'security writeups and notes.',
  /** Sprache der Seite: 'en' oder 'de' */
  lang: 'en',
  /** Leere Liste = Zeile wird ausgeblendet */
  links: [] as { label: string; href: string }[],
  // Beispiel: links: [{ label: 'github', href: 'https://github.com/...' }],
  projects: [] as { name: string; description: string; href?: string }[],
  // Beispiel: projects: [{ name: 'mein-tool', description: 'was es tut', href: 'https://...' }],
};
