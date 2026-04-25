# Website-Konzept: Sattler Elektrotechnik GmbH & Co. KG

**Datum:** 2026-04-25  
**Kunde:** Sattler Elektrotechnik GmbH & Co. KG, Rodgau  
**Website:** https://www.sattler-elektrotechnik.de  

---

## 1. Ausgangslage

Die bestehende Website läuft auf einem veralteten TYPO3-System (~2010er Design). Sie kommuniziert weder die KNX-/Gira-Partnerschaften noch die Projektgröße (Sportzentren, Großobjekte) angemessen. Ziel ist ein vollständiger Relaunch.

---

## 2. Zielgruppen

Beide gleichwertig:

- **Privatkunden** — Elektroinstallation, Smart Home, Wallbox, E-Check, Reparaturen
- **Gewerbe & Industrie** — Großobjekte, Sportzentren, Hausverwaltungen, gewerbliche Anlagen

---

## 3. Visuelles Konzept

### Richtung
**Seriös-Modern** — professionell und zugänglich, funktioniert für beide Zielgruppen gleichzeitig. Kein reines Handwerk-Signal, kein Tech-Spezialist-Signal.

### Farben
| Rolle | Farbe | Hex |
|-------|-------|-----|
| Primär | Dunkelblau | `#1e3a5f` |
| Akzent / CTA | Akzentblau | `#2563eb` |
| Highlights (auf Dunkel) | Hellblau | `#93c5fd` |
| Seitenhintergrund | Sehr helles Blau | `#f8faff` |
| Text | Dunkelgrau | `#1a1a1a` |
| Sekundärtext | Grau | `#555555` |

### Typografie
- **Schrift:** Inter (Google Fonts)
- **Gewichte:** 400 (Fließtext), 600 (Labels/Nav), 700 (Überschriften), 800 (Hero)
- **Stil:** Kein Serifen-Mix, durchgehend Inter

### Icons
- SVG, Outline-Stil, stroke-width 1.8
- Keine Emojis
- Einheitliche Linienstärke über alle Icons

---

## 4. Sitemap

```
Startseite
├── Leistungen (Dropdown)
│   ├── Elektroinstallation
│   ├── Smart Home / KNX
│   ├── E-Mobilität / Wallbox
│   ├── Service & Wartung
│   ├── Gewerbe & Industrie
│   ├── Baustrom
│   └── Beratung
├── Referenzen
├── Über uns
└── Kontakt
```

**Navigation:** Leistungs-Dropdown in der Hauptnavigation. Telefonnummer als CTA-Button rechts in der Nav-Leiste.

---

## 5. Seitenstruktur

### Startseite (Homepage)

| Position | Element | Inhalt |
|----------|---------|--------|
| 1 | Navigation | Logo · Leistungen ▾ · Referenzen · Über uns · Kontakt · Telefon-CTA |
| 2 | Hero | Dunkelblau-Gradient · Headline · Subtext · 2 Buttons |
| 3 | Zielgruppen-Einstieg | 2 Kacheln: Privatkunden / Gewerbe & Industrie |
| 4 | Leistungsübersicht | 4×2-Kachelraster, alle 7 Leistungen + "Alle Leistungen" |
| 5 | Trust-Leiste | 20+ Jahre · 24h Notdienst · KNX Partner · Gira Aktiv Partner · Innungsfachbetrieb |
| 6 | Abschluss-CTA | "Bereit für Ihr Projekt?" · Formular-Link + Telefon |
| 7 | Footer | Kontakt · Impressum · Datenschutz · Social |

**Hero-Text (Entwurf):**
> Elektrotechnik mit Meisterqualität.  
> Für Privat & Gewerbe.

**Subtext:**
> Von der einfachen Steckdose bis zur vollautomatisierten Gewerbeanlage — zuverlässig, termintreu, seit 2003 im Rhein-Main-Gebiet.

### Leistungsseiten (je eine, einheitliche Struktur)

1. Hero mit Leistungsname + kurzer Beschreibung
2. Was wir machen (Leistungsumfang)
3. Besonderheiten / Vorteile
4. Referenzbeispiel (Bild + kurze Beschreibung)
5. CTA → Kontakt

### Referenzen

Projektübersicht als Kachelraster mit Foto, Projekttyp, Ort und kurzem Ergebnis.

### Über uns

Firmengeschichte (2003 → heute), Meisterprüfung 2008, Innungsfachbetrieb, Team, Zertifikate (KNX, Gira, e-Markenbetrieb, E-Check).

### Kontakt

Formular (Name, E-Mail, Telefon, Betreff, Nachricht) + Adresse + Google Maps + Telefon + 24h-Notdienst-Hinweis.

---

## 6. Chat-Widget (regelbasiert, kein API)

Ein eingebettetes Chat-Widget (Position: unten rechts) als reiner JavaScript-Entscheidungsbaum. Keine externe API, keine laufenden Kosten.

### Entscheidungsbaum (Hauptpfade)

```
"Wie kann ich helfen?"
├── Leistungen & Preise
│   ├── Smart Home / KNX
│   ├── Wallbox / E-Mobilität
│   ├── Elektroinstallation
│   └── Sonstiges → Kontaktformular
├── Termin anfragen → Kontaktformular
├── Notdienst → Telefonnummer + 24h-Hinweis
└── Sonstiges → Kontaktformular
```

### Technische Anforderungen
- Reines HTML/CSS/JS, kein Framework erforderlich
- Bubble-Icon unten rechts (Dunkelblau)
- Öffnet als Chat-Overlay
- Klick-basiert (keine Freitexteingabe)
- Später auf Claude API upgradesfähig

---

## 7. Inhaltsübernahme (bestehende Website)

Alle Inhalte der aktuellen Website müssen vollständig übernommen und in die neue Struktur eingebettet werden — kein Inhalt darf verloren gehen.

**Bestandsinhalte von sattler-elektrotechnik.de:**
- Alle Leistungsbeschreibungen (Elektroinstallation, KNX, Baustrom, Service & Wartung etc.)
- Unternehmensgeschichte und Firmenvorstellung
- Partnerlogos und Zertifikate (KNX, Gira, e-masters, E-Check, e-Markenbetrieb)
- Kontaktdaten, Adresse, Telefonnummer (inkl. 24h-Notdienst: +49-177-2493864)
- Stellenangebote (auf Über-uns-Seite oder eigene Unterseite)
- Download-Bereich (falls Dokumente vorhanden)
- Alle vorhandenen Bilder und Referenzen

**Vorgehen:** Bestehende Seite vollständig crawlen, Inhalte inventarisieren, dann strukturiert in neue Seiten übertragen.

---

## 8. SEO-Konzept

### Technisches SEO
- HTTPS (Pflicht)
- Mobile-first, Core Web Vitals optimiert
- Saubere URL-Struktur: `/leistungen/smart-home-knx/`, `/leistungen/wallbox/` etc.
- `sitemap.xml` + `robots.txt`
- Canonical Tags auf allen Seiten
- Strukturierte Daten: `LocalBusiness`, `ElectricalContractor` (Schema.org)

### On-Page SEO (je Leistungsseite)
- Spezifischer `<title>`: z.B. "KNX Smart Home Installation Rodgau | Sattler Elektrotechnik"
- Meta Description mit lokalem Bezug und CTA
- H1 pro Seite (eindeutig, keyword-relevant)
- Alt-Texte auf allen Bildern

### Lokales SEO (wichtigster Hebel)
- NAP-Konsistenz (Name, Adresse, Telefon) auf allen Seiten und im Schema
- Google Business Profile verlinkt
- Zielregion "Rhein-Main" explizit in Texten und Metadaten
- Keyword-Cluster: `Elektriker Rodgau`, `KNX Elektrotechnik Rhein-Main`, `Wallbox Installation Offenbach` etc.

### Content-SEO
- Jede Leistungsseite mit eigenem, einzigartigem Text (kein doppelter Content)
- FAQ-Bereich pro Leistungsseite (strukturierte Daten `FAQPage`)
- Interne Verlinkung zwischen verwandten Leistungsseiten

---

## 9. Technische Rahmenbedingungen

- **CMS:** Offen (empfohlen: WordPress + Elementor oder Webflow)
- **Hosting:** Standard-Webhosting, kein Sonderanforderung
- **HTTPS:** Pflicht
- **Mobile-first:** Responsive für alle Breakpoints
- **Ladezeit:** Bilder komprimiert, Google Fonts mit `display=swap`
- **SEO:** Seitenspezifische Meta-Tags, strukturierte Daten (LocalBusiness), sitemap.xml

---

## 10. Offene Punkte (vor Umsetzung zu klären)

- [ ] Vorhandenes Bildmaterial (Projektfotos, Teamfotos)?
- [ ] Gewünschtes CMS / Technologie-Stack
- [ ] Soll Google Maps auf der Kontaktseite eingebunden werden?
- [ ] Referenzprojekte für die Referenzseite (Texte + Bilder)
- [ ] Soll ein Blog / Newsbereich aufgenommen werden?
