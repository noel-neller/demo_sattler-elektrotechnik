export interface ChatNode {
  id: string;
  message: string;
  options?: { label: string; next: string }[];
  action?: 'contact' | 'phone' | 'end';
  actionData?: string;
}

export const chatTree: ChatNode[] = [
  {
    id: 'start',
    message: 'Hallo! Wie kann ich Ihnen helfen?',
    options: [
      { label: 'Leistungen & Preise', next: 'leistungen' },
      { label: 'Termin anfragen', next: 'termin' },
      { label: 'Notdienst', next: 'notdienst' },
      { label: 'Sonstiges', next: 'sonstiges' },
    ],
  },
  {
    id: 'leistungen',
    message: 'Welchen Bereich interessiert Sie?',
    options: [
      { label: 'Smart Home / KNX', next: 'knx' },
      { label: 'Wallbox / E-Mobilität', next: 'wallbox' },
      { label: 'Elektroinstallation', next: 'installation' },
      { label: 'Anderes', next: 'sonstiges' },
    ],
  },
  {
    id: 'knx',
    message: 'Als zertifizierter KNX-Partner planen und installieren wir Ihre Smart-Home-Anlage. Kosten hängen vom Umfang ab — am besten sprechen wir persönlich darüber.',
    options: [{ label: 'Anfrage stellen', next: 'termin' }],
  },
  {
    id: 'wallbox',
    message: 'Wir installieren Wallboxen für Privat und Gewerbe — fördergerecht und normkonform. Gerne erstellen wir ein Angebot.',
    options: [{ label: 'Angebot anfragen', next: 'termin' }],
  },
  {
    id: 'installation',
    message: 'Von der Steckdose bis zur kompletten Hausinstallation — wir sind Ihr Meisterbetrieb im Rhein-Main-Gebiet.',
    options: [{ label: 'Anfrage stellen', next: 'termin' }],
  },
  {
    id: 'termin',
    message: 'Perfekt! Nutzen Sie unser Kontaktformular oder rufen Sie uns direkt an — wir melden uns innerhalb von 24 Stunden.',
    action: 'contact',
    actionData: '/kontakt',
  },
  {
    id: 'notdienst',
    message: 'Unser 24h-Notdienst ist für Sie da — auch an Wochenenden und Feiertagen.',
    action: 'phone',
    actionData: '+491772493864',
  },
  {
    id: 'sonstiges',
    message: 'Für alle anderen Fragen stehen wir gerne persönlich zur Verfügung.',
    action: 'contact',
    actionData: '/kontakt',
  },
];
