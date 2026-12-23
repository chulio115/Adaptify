// Alle Projekte an einer Stelle. Ein neues Projekt = ein neuer Eintrag hier
// plus Texte unter projects.items.<id> in src/i18n/locales/de.json und en.json.
//
// kind:     'client' (Kundenprojekt) oder 'lab' (eigenes Projekt, keine Referenz)
// status:   'live' = volle Karte, 'upcoming' = gestrichelte „In Arbeit“-Karte
// featured: true = darf auf die Startseite. Dort stehen höchstens 3 Karten,
//           Kundenprojekte zuerst. Gibt es 3 Kundenprojekte, fallen Labor-Projekte
//           automatisch von der Startseite (bleiben auf /projekte).
// linkLive: Links erst auf true, wenn die verlinkte Seite HTTPS und ein vollständiges
//           Impressum hat. Bei false zeigt die Karte statt des Buttons den Status-Text.
// name:     fester Projektname statt übersetztem Titel (z. B. Arbeitstitel einer App).
//           Die Texte holen ihn per {{name}}.
export const projects = [
  {
    id: 'easyLiving',
    kind: 'client',
    status: 'live',
    featured: true,
    logo: { src: '/project-logos/easy-living-modern-icon.svg', round: true, bg: 'bg-[#001D3D]' },
    // Link erst, wenn katamaran-easy-living.de mit HTTPS läuft (heute nur IP ohne HTTPS)
    url: null,
    linkLive: false,
  },
  {
    id: 'dogTrainer',
    kind: 'client',
    status: 'upcoming',
    featured: true,
  },
  {
    id: 'restaurant',
    kind: 'client',
    status: 'upcoming',
    featured: false,
  },
  {
    id: 'spotmap',
    kind: 'lab',
    status: 'live',
    featured: true,
    // Arbeitstitel, wird noch geändert. Nur hier anpassen.
    name: 'spotmap',
    logo: { src: '/project-logos/spotmap-icon.svg' },
    url: 'https://spotmap115.netlify.app',
    cta: { href: 'https://spotmap115.netlify.app/demo', labelKey: 'projects.ctaDemo' },
    // seit 20.12.2026: Impressum steht
    linkLive: true,
  },
  {
    id: 'monatsblick',
    kind: 'lab',
    status: 'live',
    featured: false,
    name: 'Monatsblick',
    logo: { src: '/project-logos/monatsblick-icon.svg' },
    url: 'https://monatsblick.netlify.app',
    cta: { href: 'https://monatsblick.netlify.app', labelKey: 'projects.ctaView' },
    // Impressum und Datenschutz sind live, geprüft am 23.12.2026
    linkLive: true,
  },
  {
    id: 'kreativecke',
    kind: 'lab',
    status: 'live',
    featured: false,
    icon: 'sparkles',
    url: 'https://claudescc.netlify.app',
    cta: { href: 'https://claudescc.netlify.app', labelKey: 'projects.ctaView' },
    // Impressum der Kreativecke live seit 2026-12-20
    linkLive: true,
  },
  {
    id: 'anglerApp',
    kind: 'lab',
    status: 'upcoming',
    featured: false,
  },
];

export const HOME_LIMIT = 3;

export function homeProjects() {
  const featured = projects.filter((p) => p.featured);
  return [
    ...featured.filter((p) => p.kind === 'client'),
    ...featured.filter((p) => p.kind === 'lab'),
  ].slice(0, HOME_LIMIT);
}
