export interface Service {
  slug: string;
  title: string;
  shortDesc: string;
  metaDescription: string;
  keywords: string;
  highlight?: boolean;
  badge?: string;
  icon: string;
}

export const services: Service[] = [
  {
    slug: 'elektroinstallation',
    title: 'Elektroinstallation',
    shortDesc: 'Neubau, Altbausanierung und Erweiterungen — sicher, normgerecht und zukunftssicher.',
    metaDescription: 'Elektroinstallation in Rodgau und Rhein-Main. Neubau, Sanierung, Unterverteilungen. Meisterbetrieb seit 2003. Jetzt anfragen.',
    keywords: 'Elektroinstallation Rodgau, Elektriker Offenbach, Elektroinstallation Rhein-Main',
    icon: 'M13 2 3 14l9 0-1 8 10-12-9 0z',
  },
  {
    slug: 'smart-home-knx',
    title: 'Smart Home / KNX',
    shortDesc: 'Als zertifizierter KNX-Partner planen und installieren wir Ihre Hausautomation.',
    metaDescription: 'KNX Smart Home Installation Rodgau. Licht, Heizung, Rollläden zentral steuern. Zertifizierter KNX-Partner. Gira Aktiv Partner.',
    keywords: 'KNX Smart Home Rodgau, Hausautomation Rhein-Main, Gira Partner Offenbach',
    highlight: true,
    badge: 'KNX-Partner',
    icon: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10',
  },
  {
    slug: 'e-mobilitaet-wallbox',
    title: 'E-Mobilität / Wallbox',
    shortDesc: 'Wallbox-Installation für Privat und Gewerbe — schnell, sicher und fördergerecht.',
    metaDescription: 'Wallbox Installation Rodgau. E-Mobilität Ladeinfrastruktur für Privat und Gewerbe. Zertifizierter Elektrofachbetrieb.',
    keywords: 'Wallbox Installation Rodgau, Ladestation Elektroauto Rhein-Main, E-Mobilität Offenbach',
    icon: 'M1 3h15a2 2 0 012 2v9H1V3zM16 8h4l3 3v5h-7M5.5 21a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM18.5 21a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  },
  {
    slug: 'service-wartung',
    title: 'Service & Wartung',
    shortDesc: '24h-Notdienst, E-Check, Reparaturen — wir sind auch nach der Installation für Sie da.',
    metaDescription: 'Elektriker Notdienst Rodgau 24h. E-Check, Wartung und Reparaturen. Telefon: 0177 2493864.',
    keywords: 'Elektriker Notdienst Rodgau, E-Check Rhein-Main, Elektro Reparatur Offenbach',
    icon: 'M12 2a10 10 0 100 20A10 10 0 0012 2zm0 6v4l3 3',
  },
  {
    slug: 'gewerbe-industrie',
    title: 'Gewerbe & Industrie',
    shortDesc: 'Großobjekte, Sportzentren und Hausverwaltungen — mit Planung, Bauleitung und 24h-Service.',
    metaDescription: 'Gewerbeelektrik Rodgau. Elektrotechnik für Großobjekte, Sportzentren und Industrie im Rhein-Main-Gebiet.',
    keywords: 'Gewerbeelektrik Rodgau, Industrieelektrik Rhein-Main, Elektrotechnik Großobjekte',
    icon: 'M3 21h18M3 10l6-6v6M9 4v6l6-6v17M15 4v17M15 10h6v11',
  },
  {
    slug: 'baustrom',
    title: 'Baustrom',
    shortDesc: 'Baustromanschlüsse und Equipment für Baustellen, Straßenfeste und Veranstaltungen.',
    metaDescription: 'Baustrom Rodgau und Rhein-Main. Schnelle Anschlüsse, Leihmaterial und Verteiler für Baustellen und Veranstaltungen.',
    keywords: 'Baustrom Rodgau, Baustromanschluss Offenbach, Strom Veranstaltung Rhein-Main',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    slug: 'beratung',
    title: 'Beratung',
    shortDesc: 'Wir beraten Sie umfassend — von der Planung bis zur Umsetzung Ihrer Elektroanlage.',
    metaDescription: 'Elektrotechnik Beratung Rodgau. Planung, Energiesparen, Erneuerbare Energien. Persönlich und kompetent.',
    keywords: 'Elektroberatung Rodgau, Elektrotechnik Planung Rhein-Main',
    icon: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z',
  },
];

export function getService(slug: string): Service | undefined {
  return services.find(s => s.slug === slug);
}
