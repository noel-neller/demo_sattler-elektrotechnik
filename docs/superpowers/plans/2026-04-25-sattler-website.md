# Sattler Elektrotechnik Website — Implementierungsplan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Vollständige Astro-Website für Sattler Elektrotechnik mit 13 Seiten, Chat-Widget und SEO-Optimierung.

**Architecture:** Astro static site generator, reines CSS (keine UI-Bibliothek), vanilla JS für Chat-Widget. Komponenten-basiert mit BaseLayout und LeistungLayout als Templates. Kein Backend — Kontaktformular via Netlify Forms.

**Tech Stack:** Astro 4.x, TypeScript, CSS Custom Properties, Vanilla JS

---

## Dateistruktur

```
src/
  components/
    Nav.astro           — Desktop-Nav mit Dropdown + Mobile-Hamburger
    Footer.astro        — Links, Kontakt, Social
    Hero.astro          — Gradient-Hero-Section
    AudienceCards.astro — Privat/Gewerbe Einstiegskacheln
    ServiceGrid.astro   — 4×2 Leistungsraster
    TrustBar.astro      — Trust-Leiste (Stats + Zertifikate)
    CTASection.astro    — Abschluss-CTA
    ChatWidget.astro    — Regelbasiertes Chat-Widget
    SEOMeta.astro       — <head> Meta-Tags + Schema.org
  layouts/
    BaseLayout.astro    — HTML-Shell, Fonts, Nav, Footer
    LeistungLayout.astro — Template für alle 7 Leistungsseiten
  pages/
    index.astro
    referenzen.astro
    ueber-uns.astro
    kontakt.astro
    impressum.astro
    datenschutz.astro
    leistungen/
      index.astro
      elektroinstallation.astro
      smart-home-knx.astro
      e-mobilitaet-wallbox.astro
      service-wartung.astro
      gewerbe-industrie.astro
      baustrom.astro
      beratung.astro
  styles/
    global.css          — CSS-Variablen, Reset, Basis-Typografie
  data/
    services.ts         — Leistungs-Daten (Titel, URL, Icon, Beschreibung)
    chat.ts             — Chat-Entscheidungsbaum-Daten
public/
  robots.txt
  favicon.svg
astro.config.mjs
package.json
tsconfig.json
```

---

## Task 1: Projekt-Setup

**Files:**
- Create: `astro.config.mjs`
- Create: `package.json`
- Create: `tsconfig.json`

- [ ] **Schritt 1: Astro-Projekt initialisieren**

```bash
cd /Users/noel/Documents/claude/sattler-elektrotechnik
npm create astro@latest . -- --template minimal --typescript strict --no-git --install
```

- [ ] **Schritt 2: Sitemap-Integration installieren**

```bash
npm install @astrojs/sitemap
```

- [ ] **Schritt 3: astro.config.mjs konfigurieren**

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.sattler-elektrotechnik.de',
  integrations: [sitemap()],
});
```

- [ ] **Schritt 4: Dev-Server starten und prüfen**

```bash
npm run dev
```
Erwartung: `http://localhost:4321` lädt ohne Fehler.

- [ ] **Schritt 5: Commit**

```bash
git init
git add .
git commit -m "feat: Astro-Projekt initialisiert"
```

---

## Task 2: Global CSS — Design-System

**Files:**
- Create: `src/styles/global.css`

- [ ] **Schritt 1: global.css schreiben**

```css
/* src/styles/global.css */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');

:root {
  --color-primary: #1e3a5f;
  --color-accent: #2563eb;
  --color-accent-light: #93c5fd;
  --color-bg: #f8faff;
  --color-bg-card: #f0f4ff;
  --color-text: #1a1a1a;
  --color-text-muted: #555555;
  --color-border: #e5e7eb;
  --color-white: #ffffff;

  --font-family: 'Inter', system-ui, sans-serif;
  --font-weight-normal: 400;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --font-weight-extrabold: 800;

  --radius-sm: 3px;
  --radius-md: 6px;
  --spacing-section: 4rem;
  --max-width: 1100px;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { font-family: var(--font-family); font-size: 16px; color: var(--color-text); background: var(--color-bg); scroll-behavior: smooth; }

body { min-height: 100vh; }

img { max-width: 100%; height: auto; display: block; }

a { color: var(--color-accent); text-decoration: none; }
a:hover { text-decoration: underline; }

h1, h2, h3, h4 { line-height: 1.2; color: var(--color-primary); }

.container { max-width: var(--max-width); margin: 0 auto; padding: 0 1.5rem; }

.section { padding: var(--spacing-section) 0; }

.label {
  font-size: 0.688rem;
  letter-spacing: 0.2em;
  font-weight: var(--font-weight-semibold);
  color: var(--color-accent);
  text-transform: uppercase;
  margin-bottom: 0.5rem;
  display: block;
}

.btn-primary {
  display: inline-block;
  background: var(--color-primary);
  color: var(--color-white);
  padding: 0.625rem 1.5rem;
  font-size: 0.875rem;
  font-weight: var(--font-weight-bold);
  border-radius: var(--radius-sm);
  border: none;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-primary:hover { background: #162d4a; text-decoration: none; }

.btn-secondary {
  display: inline-block;
  background: transparent;
  color: var(--color-primary);
  padding: 0.625rem 1.5rem;
  font-size: 0.875rem;
  font-weight: var(--font-weight-semibold);
  border-radius: var(--radius-sm);
  border: 2px solid var(--color-primary);
  cursor: pointer;
  transition: background 0.2s;
}
.btn-secondary:hover { background: var(--color-bg-card); text-decoration: none; }

.btn-white {
  display: inline-block;
  background: var(--color-white);
  color: var(--color-primary);
  padding: 0.625rem 1.5rem;
  font-size: 0.875rem;
  font-weight: var(--font-weight-bold);
  border-radius: var(--radius-sm);
  border: none;
  cursor: pointer;
  transition: opacity 0.2s;
}
.btn-white:hover { opacity: 0.9; text-decoration: none; }

.btn-outline-white {
  display: inline-block;
  background: transparent;
  color: var(--color-white);
  padding: 0.625rem 1.5rem;
  font-size: 0.875rem;
  font-weight: var(--font-weight-semibold);
  border-radius: var(--radius-sm);
  border: 2px solid rgba(255,255,255,0.4);
  cursor: pointer;
  transition: border-color 0.2s;
}
.btn-outline-white:hover { border-color: rgba(255,255,255,0.8); text-decoration: none; }

@media (max-width: 768px) {
  :root { --spacing-section: 2.5rem; }
}
```

- [ ] **Schritt 2: Commit**

```bash
git add src/styles/global.css
git commit -m "feat: Design-System CSS-Variablen und Basis-Styles"
```

---

## Task 3: SEOMeta-Komponente

**Files:**
- Create: `src/components/SEOMeta.astro`

- [ ] **Schritt 1: SEOMeta schreiben**

```astro
---
// src/components/SEOMeta.astro
interface Props {
  title: string;
  description: string;
  canonical?: string;
  schema?: object;
}
const { title, description, canonical, schema } = Astro.props;
const siteUrl = 'https://www.sattler-elektrotechnik.de';
const fullTitle = title.includes('Sattler') ? title : `${title} | Sattler Elektrotechnik`;
const canonicalUrl = canonical ?? Astro.url.href;

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ElectricalContractor"],
  "name": "Sattler Elektrotechnik GmbH & Co. KG",
  "url": siteUrl,
  "telephone": "+49-6106-644642",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Justus-von-Liebig-Straße 9",
    "addressLocality": "Rodgau",
    "postalCode": "63110",
    "addressCountry": "DE"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 50.0, "longitude": 8.88 },
  "areaServed": "Rhein-Main-Gebiet",
  "openingHours": "Mo-Fr 08:00-17:00",
  ...schema
};
---
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{fullTitle}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonicalUrl} />
<meta property="og:title" content={fullTitle} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonicalUrl} />
<meta property="og:type" content="website" />
<meta name="robots" content="index, follow" />
<script type="application/ld+json" set:html={JSON.stringify(localBusinessSchema)} />
```

- [ ] **Schritt 2: Commit**

```bash
git add src/components/SEOMeta.astro
git commit -m "feat: SEOMeta-Komponente mit Schema.org LocalBusiness"
```

---

## Task 4: BaseLayout

**Files:**
- Create: `src/layouts/BaseLayout.astro`

- [ ] **Schritt 1: BaseLayout schreiben**

```astro
---
// src/layouts/BaseLayout.astro
import SEOMeta from '../components/SEOMeta.astro';
import Nav from '../components/Nav.astro';
import Footer from '../components/Footer.astro';
import ChatWidget from '../components/ChatWidget.astro';
import '../styles/global.css';

interface Props {
  title: string;
  description: string;
  canonical?: string;
  schema?: object;
}
const { title, description, canonical, schema } = Astro.props;
---
<!doctype html>
<html lang="de">
  <head>
    <SEOMeta {title} {description} {canonical} {schema} />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet" />
  </head>
  <body>
    <Nav />
    <main>
      <slot />
    </main>
    <Footer />
    <ChatWidget />
  </body>
</html>
```

- [ ] **Schritt 2: Commit**

```bash
git add src/layouts/BaseLayout.astro
git commit -m "feat: BaseLayout mit Nav, Footer, ChatWidget"
```

---

## Task 5: Nav-Komponente

**Files:**
- Create: `src/components/Nav.astro`

- [ ] **Schritt 1: Nav schreiben**

```astro
---
// src/components/Nav.astro
const leistungen = [
  { href: '/leistungen/elektroinstallation', label: 'Elektroinstallation' },
  { href: '/leistungen/smart-home-knx', label: 'Smart Home / KNX' },
  { href: '/leistungen/e-mobilitaet-wallbox', label: 'E-Mobilität / Wallbox' },
  { href: '/leistungen/service-wartung', label: 'Service & Wartung' },
  { href: '/leistungen/gewerbe-industrie', label: 'Gewerbe & Industrie' },
  { href: '/leistungen/baustrom', label: 'Baustrom' },
  { href: '/leistungen/beratung', label: 'Beratung' },
];
---
<nav class="nav">
  <div class="nav__inner container">
    <a href="/" class="nav__logo">
      <span class="nav__logo-icon"></span>
      <span class="nav__logo-text">SATTLER ELEKTROTECHNIK</span>
    </a>

    <ul class="nav__links" id="nav-links">
      <li><a href="/">Startseite</a></li>
      <li class="nav__dropdown">
        <button class="nav__dropdown-btn" aria-expanded="false" aria-haspopup="true">
          Leistungen <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <ul class="nav__dropdown-menu">
          {leistungen.map(l => <li><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </li>
      <li><a href="/referenzen">Referenzen</a></li>
      <li><a href="/ueber-uns">Über uns</a></li>
      <li><a href="/kontakt">Kontakt</a></li>
    </ul>

    <a href="tel:+4961066446" class="nav__cta btn-primary">☎ 06106 644642</a>

    <button class="nav__burger" id="nav-burger" aria-label="Menü öffnen">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>

<style>
.nav {
  background: var(--color-primary);
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}
.nav__inner {
  display: flex;
  align-items: center;
  gap: 2rem;
  height: 64px;
}
.nav__logo {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  text-decoration: none;
  flex-shrink: 0;
}
.nav__logo-icon {
  width: 28px;
  height: 28px;
  background: var(--color-accent);
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.nav__logo-text {
  color: var(--color-white);
  font-weight: var(--font-weight-bold);
  font-size: 0.875rem;
  letter-spacing: 0.06em;
}
.nav__links {
  display: flex;
  list-style: none;
  gap: 1.75rem;
  margin: 0;
  flex: 1;
}
.nav__links a {
  color: rgba(255,255,255,0.85);
  font-size: 0.875rem;
  font-weight: var(--font-weight-semibold);
  transition: color 0.2s;
}
.nav__links a:hover { color: #fff; text-decoration: none; }
.nav__dropdown { position: relative; }
.nav__dropdown-btn {
  background: none;
  border: none;
  color: rgba(255,255,255,0.85);
  font-size: 0.875rem;
  font-weight: var(--font-weight-semibold);
  font-family: var(--font-family);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0;
  transition: color 0.2s;
}
.nav__dropdown-btn:hover { color: #fff; }
.nav__dropdown-menu {
  display: none;
  position: absolute;
  top: calc(100% + 0.75rem);
  left: 0;
  background: var(--color-white);
  border-radius: var(--radius-md);
  box-shadow: 0 8px 24px rgba(0,0,0,0.12);
  list-style: none;
  min-width: 220px;
  padding: 0.5rem 0;
}
.nav__dropdown:hover .nav__dropdown-menu,
.nav__dropdown-btn[aria-expanded="true"] + .nav__dropdown-menu {
  display: block;
}
.nav__dropdown-menu a {
  display: block;
  padding: 0.625rem 1.25rem;
  color: var(--color-text);
  font-size: 0.875rem;
  font-weight: var(--font-weight-semibold);
}
.nav__dropdown-menu a:hover { background: var(--color-bg-card); text-decoration: none; }
.nav__cta { margin-left: auto; flex-shrink: 0; font-size: 0.813rem; }
.nav__burger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; }
.nav__burger span { display: block; width: 22px; height: 2px; background: #fff; border-radius: 2px; }

@media (max-width: 900px) {
  .nav__links { display: none; }
  .nav__cta { display: none; }
  .nav__burger { display: flex; margin-left: auto; }
  .nav__links.is-open {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    background: var(--color-primary);
    padding: 1rem 1.5rem 1.5rem;
    gap: 1rem;
    z-index: 99;
  }
  .nav__dropdown-menu { position: static; box-shadow: none; background: rgba(255,255,255,0.1); border-radius: var(--radius-sm); }
  .nav__dropdown-menu a { color: rgba(255,255,255,0.85); }
  .nav__dropdown-menu a:hover { background: rgba(255,255,255,0.1); }
}
</style>

<script>
const burger = document.getElementById('nav-burger');
const links = document.getElementById('nav-links');
burger?.addEventListener('click', () => links?.classList.toggle('is-open'));

document.querySelectorAll('.nav__dropdown-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
  });
});
</script>
```

- [ ] **Schritt 2: Commit**

```bash
git add src/components/Nav.astro
git commit -m "feat: Nav mit Dropdown und Mobile-Hamburger"
```

---

## Task 6: Footer-Komponente

**Files:**
- Create: `src/components/Footer.astro`

- [ ] **Schritt 1: Footer schreiben**

```astro
---
// src/components/Footer.astro
---
<footer class="footer">
  <div class="footer__inner container">
    <div class="footer__brand">
      <span class="footer__logo-icon"></span>
      <span class="footer__logo-text">SATTLER ELEKTROTECHNIK</span>
      <p>Ihr Elektrofachbetrieb im Rhein-Main-Gebiet seit 2003.</p>
    </div>
    <div class="footer__col">
      <h4>Leistungen</h4>
      <ul>
        <li><a href="/leistungen/elektroinstallation">Elektroinstallation</a></li>
        <li><a href="/leistungen/smart-home-knx">Smart Home / KNX</a></li>
        <li><a href="/leistungen/e-mobilitaet-wallbox">E-Mobilität / Wallbox</a></li>
        <li><a href="/leistungen/service-wartung">Service & Wartung</a></li>
        <li><a href="/leistungen/gewerbe-industrie">Gewerbe & Industrie</a></li>
        <li><a href="/leistungen/baustrom">Baustrom</a></li>
        <li><a href="/leistungen/beratung">Beratung</a></li>
      </ul>
    </div>
    <div class="footer__col">
      <h4>Unternehmen</h4>
      <ul>
        <li><a href="/ueber-uns">Über uns</a></li>
        <li><a href="/referenzen">Referenzen</a></li>
        <li><a href="/kontakt">Kontakt</a></li>
        <li><a href="/impressum">Impressum</a></li>
        <li><a href="/datenschutz">Datenschutz</a></li>
      </ul>
    </div>
    <div class="footer__col">
      <h4>Kontakt</h4>
      <address>
        <p>Justus-von-Liebig-Straße 9<br />63110 Rodgau-Jügesheim</p>
        <p><a href="tel:+496106644642">06106 644642</a></p>
        <p><a href="mailto:info@sattler-elektrotechnik.de">info@sattler-elektrotechnik.de</a></p>
        <p class="footer__notdienst">24h Notdienst: <a href="tel:+491772493864">0177 2493864</a></p>
      </address>
    </div>
  </div>
  <div class="footer__bottom">
    <div class="container">
      <p>© {new Date().getFullYear()} Sattler Elektrotechnik GmbH & Co. KG · <a href="/impressum">Impressum</a> · <a href="/datenschutz">Datenschutz</a></p>
    </div>
  </div>
</footer>

<style>
.footer { background: var(--color-primary); color: rgba(255,255,255,0.8); margin-top: auto; }
.footer__inner { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; padding: 3rem 1.5rem; }
.footer__brand { display: flex; flex-direction: column; gap: 0.75rem; }
.footer__logo-icon { width: 28px; height: 28px; background: var(--color-accent); border-radius: var(--radius-sm); display: block; }
.footer__logo-text { color: #fff; font-weight: var(--font-weight-bold); font-size: 0.813rem; letter-spacing: 0.06em; }
.footer__brand p { font-size: 0.875rem; line-height: 1.6; }
.footer__col h4 { color: #fff; font-size: 0.875rem; font-weight: var(--font-weight-bold); margin-bottom: 1rem; }
.footer__col ul { list-style: none; display: flex; flex-direction: column; gap: 0.5rem; }
.footer__col a { color: rgba(255,255,255,0.75); font-size: 0.875rem; transition: color 0.2s; }
.footer__col a:hover { color: #fff; text-decoration: none; }
address { font-style: normal; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.875rem; }
.footer__notdienst { color: var(--color-accent-light); font-weight: var(--font-weight-semibold); }
.footer__bottom { border-top: 1px solid rgba(255,255,255,0.1); padding: 1rem 0; }
.footer__bottom p { font-size: 0.813rem; text-align: center; }
.footer__bottom a { color: rgba(255,255,255,0.7); }
@media (max-width: 768px) {
  .footer__inner { grid-template-columns: 1fr 1fr; gap: 2rem; }
  .footer__brand { grid-column: 1 / -1; }
}
@media (max-width: 480px) {
  .footer__inner { grid-template-columns: 1fr; }
}
</style>
```

- [ ] **Schritt 2: Commit**

```bash
git add src/components/Footer.astro
git commit -m "feat: Footer-Komponente"
```

---

## Task 7: Data-Dateien

**Files:**
- Create: `src/data/services.ts`
- Create: `src/data/chat.ts`

- [ ] **Schritt 1: services.ts schreiben**

```ts
// src/data/services.ts
export interface Service {
  slug: string;
  title: string;
  shortDesc: string;
  metaDescription: string;
  keywords: string;
  highlight?: boolean;
  badge?: string;
  icon: string; // SVG path data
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
```

- [ ] **Schritt 2: chat.ts schreiben**

```ts
// src/data/chat.ts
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
```

- [ ] **Schritt 3: Commit**

```bash
git add src/data/
git commit -m "feat: Services und Chat-Daten"
```

---

## Task 8: Homepage-Komponenten

**Files:**
- Create: `src/components/Hero.astro`
- Create: `src/components/AudienceCards.astro`
- Create: `src/components/ServiceGrid.astro`
- Create: `src/components/TrustBar.astro`
- Create: `src/components/CTASection.astro`

- [ ] **Schritt 1: Hero.astro schreiben**

```astro
---
// src/components/Hero.astro
---
<section class="hero">
  <div class="hero__inner container">
    <div class="hero__content">
      <span class="label">ELEKTROTECHNIK · RODGAU · RHEIN-MAIN</span>
      <h1>Elektrotechnik mit<br />Meisterqualität.<br /><span class="hero__accent">Für Privat & Gewerbe.</span></h1>
      <p>Von der einfachen Steckdose bis zur vollautomatisierten Gewerbeanlage — zuverlässig, termintreu, seit 2003 im Rhein-Main-Gebiet.</p>
      <div class="hero__actions">
        <a href="/kontakt" class="btn-white">Kostenlos anfragen</a>
        <a href="/leistungen" class="btn-outline-white">Unsere Leistungen</a>
      </div>
    </div>
  </div>
</section>

<style>
.hero {
  background: linear-gradient(135deg, var(--color-primary) 55%, var(--color-accent));
  padding: 5rem 0 4rem;
  position: relative;
  overflow: hidden;
}
.hero::after {
  content: '';
  position: absolute;
  right: 0; top: 0;
  width: 45%; height: 100%;
  background: rgba(37,99,235,0.12);
  clip-path: polygon(15% 0, 100% 0, 100% 100%, 0 100%);
}
.hero__inner { position: relative; z-index: 1; }
.hero__content { max-width: 580px; }
.hero .label { color: var(--color-accent-light); }
.hero h1 {
  color: var(--color-white);
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: var(--font-weight-extrabold);
  margin: 0.75rem 0 1.25rem;
  line-height: 1.15;
}
.hero__accent { color: var(--color-accent-light); }
.hero p { color: rgba(255,255,255,0.78); font-size: 1rem; line-height: 1.7; margin-bottom: 2rem; max-width: 480px; }
.hero__actions { display: flex; gap: 0.75rem; flex-wrap: wrap; }
@media (max-width: 600px) { .hero { padding: 3rem 0; } }
</style>
```

- [ ] **Schritt 2: AudienceCards.astro schreiben**

```astro
---
// src/components/AudienceCards.astro
---
<section class="audience">
  <div class="audience__grid">
    <a href="/leistungen/elektroinstallation" class="audience__card audience__card--privat">
      <div class="audience__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      </div>
      <h2>Privatkunden</h2>
      <p>Installation, Smart Home, Wallbox, E-Check — alles aus einer Hand für Ihr Zuhause.</p>
      <span class="audience__link">Mehr erfahren →</span>
    </a>
    <a href="/leistungen/gewerbe-industrie" class="audience__card audience__card--gewerbe">
      <div class="audience__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="3" y1="21" x2="21" y2="21"/>
          <path d="M3 10l6-6v6"/>
          <path d="M9 4v6l6-6v17"/>
          <path d="M15 4v17"/>
          <path d="M15 10h6v11"/>
        </svg>
      </div>
      <h2>Gewerbe & Industrie</h2>
      <p>Großobjekte, Sportzentren, Hausverwaltungen — mit Planung, Bauleitung und 24h-Service.</p>
      <span class="audience__link">Mehr erfahren →</span>
    </a>
  </div>
</section>

<style>
.audience__grid { display: grid; grid-template-columns: 1fr 1fr; }
.audience__card {
  padding: 2rem 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  text-decoration: none;
  border-bottom: 3px solid var(--color-border);
  transition: background 0.2s;
}
.audience__card--privat { background: var(--color-bg-card); border-right: 1px solid var(--color-border); }
.audience__card--gewerbe { background: #f8faff; }
.audience__card:hover { background: #e8effe; text-decoration: none; }
.audience__icon { width: 40px; height: 40px; color: var(--color-accent); }
.audience__icon svg { width: 100%; height: 100%; }
.audience__card h2 { font-size: 1.063rem; font-weight: var(--font-weight-bold); color: var(--color-primary); }
.audience__card p { font-size: 0.875rem; color: var(--color-text-muted); line-height: 1.6; }
.audience__link { font-size: 0.813rem; font-weight: var(--font-weight-semibold); color: var(--color-accent); margin-top: auto; }
@media (max-width: 600px) {
  .audience__grid { grid-template-columns: 1fr; }
  .audience__card--privat { border-right: none; border-bottom: 1px solid var(--color-border); }
}
</style>
```

- [ ] **Schritt 3: ServiceGrid.astro schreiben**

```astro
---
// src/components/ServiceGrid.astro
import { services } from '../data/services';
---
<section class="services section">
  <div class="container">
    <span class="label">UNSERE LEISTUNGEN</span>
    <h2>Was wir für Sie tun</h2>
    <div class="services__grid">
      {services.map(s => (
        <a
          href={`/leistungen/${s.slug}`}
          class={`services__card${s.highlight ? ' services__card--highlight' : ''}`}
        >
          <div class="services__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d={s.icon} />
            </svg>
          </div>
          <span class="services__title">{s.title}</span>
          {s.badge && <span class="services__badge">{s.badge}</span>}
        </a>
      ))}
      <a href="/leistungen" class="services__card services__card--all">
        <div class="services__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
          </svg>
        </div>
        <span class="services__title">Alle Leistungen</span>
      </a>
    </div>
  </div>
</section>

<style>
.services h2 { font-size: 1.5rem; font-weight: var(--font-weight-bold); margin-bottom: 1.5rem; }
.services__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
.services__card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.25rem 0.875rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.625rem;
  text-decoration: none;
  transition: box-shadow 0.2s, transform 0.2s;
}
.services__card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.08); transform: translateY(-2px); text-decoration: none; }
.services__card--highlight { border: 2px solid var(--color-accent); background: var(--color-bg-card); }
.services__card--all { background: #f8f9fa; color: var(--color-text-muted); }
.services__icon { width: 32px; height: 32px; color: var(--color-primary); }
.services__card--highlight .services__icon { color: var(--color-accent); }
.services__card--all .services__icon { color: #999; }
.services__icon svg { width: 100%; height: 100%; }
.services__title { font-size: 0.813rem; font-weight: var(--font-weight-semibold); color: var(--color-primary); }
.services__card--highlight .services__title { color: var(--color-accent); font-weight: var(--font-weight-bold); }
.services__card--all .services__title { color: #888; }
.services__badge { font-size: 0.688rem; color: var(--color-accent); font-weight: var(--font-weight-semibold); }
@media (max-width: 768px) { .services__grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 400px) { .services__grid { grid-template-columns: repeat(2, 1fr); } }
</style>
```

- [ ] **Schritt 4: TrustBar.astro schreiben**

```astro
---
// src/components/TrustBar.astro
const stats = [
  { value: '20+', label: 'Jahre Erfahrung' },
  { value: '24h', label: 'Notdienst' },
  { value: 'KNX Partner', label: 'Zertifiziert' },
  { value: 'Gira Aktiv Partner', label: 'Ausgezeichnet' },
  { value: 'Innungsfachbetrieb', label: 'seit 2008' },
];
---
<div class="trust">
  <div class="trust__inner container">
    {stats.map((s, i) => (
      <>
        <div class="trust__item">
          <span class="trust__value">{s.value}</span>
          <span class="trust__label">{s.label}</span>
        </div>
        {i < stats.length - 1 && <div class="trust__divider" aria-hidden="true" />}
      </>
    ))}
  </div>
</div>

<style>
.trust { background: var(--color-primary); padding: 1.5rem 0; }
.trust__inner { display: flex; justify-content: space-around; align-items: center; flex-wrap: wrap; gap: 1.5rem; }
.trust__item { text-align: center; }
.trust__value { display: block; color: var(--color-accent-light); font-size: 1.25rem; font-weight: var(--font-weight-extrabold); }
.trust__label { display: block; color: rgba(255,255,255,0.7); font-size: 0.75rem; margin-top: 2px; }
.trust__divider { width: 1px; height: 36px; background: rgba(255,255,255,0.2); }
@media (max-width: 600px) { .trust__divider { display: none; } }
</style>
```

- [ ] **Schritt 5: CTASection.astro schreiben**

```astro
---
// src/components/CTASection.astro
interface Props {
  title?: string;
  subtitle?: string;
}
const {
  title = 'Bereit für Ihr Projekt?',
  subtitle = 'Kostenlose Beratung — wir melden uns innerhalb von 24 Stunden.',
} = Astro.props;
---
<section class="cta">
  <div class="cta__inner container">
    <h2>{title}</h2>
    <p>{subtitle}</p>
    <div class="cta__actions">
      <a href="/kontakt" class="btn-primary">Kontaktformular</a>
      <a href="tel:+496106644642" class="btn-secondary">☎ 06106 644642</a>
    </div>
  </div>
</section>

<style>
.cta { background: var(--color-bg-card); border-top: 3px solid var(--color-accent); padding: 3rem 0; }
.cta__inner { text-align: center; }
.cta h2 { font-size: 1.375rem; font-weight: var(--font-weight-bold); margin-bottom: 0.5rem; }
.cta p { color: var(--color-text-muted); font-size: 0.938rem; margin-bottom: 1.5rem; }
.cta__actions { display: flex; justify-content: center; gap: 0.75rem; flex-wrap: wrap; }
</style>
```

- [ ] **Schritt 6: Commit**

```bash
git add src/components/
git commit -m "feat: Homepage-Komponenten (Hero, AudienceCards, ServiceGrid, TrustBar, CTASection)"
```

---

## Task 9: Homepage (index.astro)

**Files:**
- Create: `src/pages/index.astro`

- [ ] **Schritt 1: index.astro schreiben**

```astro
---
// src/pages/index.astro
import BaseLayout from '../layouts/BaseLayout.astro';
import Hero from '../components/Hero.astro';
import AudienceCards from '../components/AudienceCards.astro';
import ServiceGrid from '../components/ServiceGrid.astro';
import TrustBar from '../components/TrustBar.astro';
import CTASection from '../components/CTASection.astro';
---
<BaseLayout
  title="Sattler Elektrotechnik — Elektriker Rodgau & Rhein-Main"
  description="Ihr Elektrofachbetrieb im Rhein-Main-Gebiet. KNX Smart Home, Wallbox, Elektroinstallation, 24h Notdienst. Meisterbetrieb seit 2003 in Rodgau."
>
  <Hero />
  <AudienceCards />
  <ServiceGrid />
  <TrustBar />
  <CTASection />
</BaseLayout>
```

- [ ] **Schritt 2: Dev-Server prüfen**

```bash
npm run dev
```
Öffne `http://localhost:4321` — alle Sektionen sollten sichtbar und fehlerfrei sein.

- [ ] **Schritt 3: Commit**

```bash
git add src/pages/index.astro
git commit -m "feat: Homepage vollständig"
```

---

## Task 10: LeistungLayout + 7 Leistungsseiten

**Files:**
- Create: `src/layouts/LeistungLayout.astro`
- Create: `src/pages/leistungen/index.astro`
- Create: `src/pages/leistungen/elektroinstallation.astro`
- Create: `src/pages/leistungen/smart-home-knx.astro`
- Create: `src/pages/leistungen/e-mobilitaet-wallbox.astro`
- Create: `src/pages/leistungen/service-wartung.astro`
- Create: `src/pages/leistungen/gewerbe-industrie.astro`
- Create: `src/pages/leistungen/baustrom.astro`
- Create: `src/pages/leistungen/beratung.astro`

- [ ] **Schritt 1: LeistungLayout.astro schreiben**

```astro
---
// src/layouts/LeistungLayout.astro
import BaseLayout from './BaseLayout.astro';
import CTASection from '../components/CTASection.astro';
import TrustBar from '../components/TrustBar.astro';
import { services } from '../data/services';

interface Props {
  slug: string;
  faqs?: { q: string; a: string }[];
}
const { slug, faqs = [] } = Astro.props;
const service = services.find(s => s.slug === slug)!;

const faqSchema = faqs.length ? {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(f => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a }
  }))
} : undefined;
---
<BaseLayout title={service.title} description={service.metaDescription} schema={faqSchema}>
  <section class="leistung-hero">
    <div class="container">
      <span class="label">LEISTUNG</span>
      <h1>{service.title}</h1>
      <p>{service.shortDesc}</p>
      <a href="/kontakt" class="btn-white">Jetzt anfragen</a>
    </div>
  </section>

  <section class="leistung-content section">
    <div class="container leistung-content__grid">
      <div class="leistung-content__main">
        <slot />
        {faqs.length > 0 && (
          <div class="leistung-faq">
            <h2>Häufige Fragen</h2>
            {faqs.map(f => (
              <details class="leistung-faq__item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        )}
      </div>
      <aside class="leistung-sidebar">
        <div class="leistung-sidebar__box">
          <h3>Anfrage stellen</h3>
          <p>Kostenloses Erstgespräch — wir melden uns innerhalb von 24h.</p>
          <a href="/kontakt" class="btn-primary" style="width:100%;text-align:center;display:block;">Kontaktformular</a>
          <a href="tel:+496106644642" class="leistung-sidebar__phone">☎ 06106 644642</a>
        </div>
        <div class="leistung-sidebar__nav">
          <h4>Alle Leistungen</h4>
          <ul>
            {services.map(s => (
              <li><a href={`/leistungen/${s.slug}`} class={s.slug === slug ? 'active' : ''}>{s.title}</a></li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  </section>

  <TrustBar />
  <CTASection />
</BaseLayout>

<style>
.leistung-hero {
  background: linear-gradient(135deg, var(--color-primary) 60%, var(--color-accent));
  padding: 3.5rem 0;
}
.leistung-hero .label { color: var(--color-accent-light); }
.leistung-hero h1 { color: #fff; font-size: clamp(1.75rem, 3vw, 2.25rem); margin: 0.5rem 0 1rem; }
.leistung-hero p { color: rgba(255,255,255,0.8); max-width: 520px; margin-bottom: 1.5rem; line-height: 1.6; }
.leistung-content__grid { display: grid; grid-template-columns: 1fr 300px; gap: 3rem; align-items: start; }
.leistung-content__main h2 { font-size: 1.375rem; margin: 1.5rem 0 0.75rem; }
.leistung-content__main p { line-height: 1.7; color: var(--color-text-muted); margin-bottom: 1rem; }
.leistung-content__main ul { padding-left: 1.25rem; margin-bottom: 1rem; }
.leistung-content__main li { margin-bottom: 0.375rem; line-height: 1.6; color: var(--color-text-muted); }
.leistung-faq { margin-top: 2.5rem; border-top: 1px solid var(--color-border); padding-top: 1.5rem; }
.leistung-faq h2 { margin-bottom: 1rem; }
.leistung-faq__item { border: 1px solid var(--color-border); border-radius: var(--radius-md); margin-bottom: 0.5rem; padding: 0.875rem 1rem; }
.leistung-faq__item summary { font-weight: var(--font-weight-semibold); cursor: pointer; color: var(--color-primary); }
.leistung-faq__item p { margin-top: 0.625rem; color: var(--color-text-muted); font-size: 0.938rem; line-height: 1.6; }
.leistung-sidebar { position: sticky; top: 80px; display: flex; flex-direction: column; gap: 1.5rem; }
.leistung-sidebar__box { background: var(--color-bg-card); border-radius: var(--radius-md); padding: 1.5rem; border: 1px solid var(--color-border); display: flex; flex-direction: column; gap: 0.875rem; }
.leistung-sidebar__box h3 { font-size: 1rem; }
.leistung-sidebar__box p { font-size: 0.875rem; color: var(--color-text-muted); }
.leistung-sidebar__phone { font-size: 0.875rem; font-weight: var(--font-weight-semibold); color: var(--color-primary); text-align: center; display: block; }
.leistung-sidebar__nav { background: #fff; border-radius: var(--radius-md); padding: 1.25rem; border: 1px solid var(--color-border); }
.leistung-sidebar__nav h4 { font-size: 0.875rem; margin-bottom: 0.75rem; color: var(--color-text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
.leistung-sidebar__nav ul { list-style: none; display: flex; flex-direction: column; gap: 0.25rem; }
.leistung-sidebar__nav a { font-size: 0.875rem; color: var(--color-text); display: block; padding: 0.25rem 0; }
.leistung-sidebar__nav a:hover, .leistung-sidebar__nav a.active { color: var(--color-accent); font-weight: var(--font-weight-semibold); text-decoration: none; }
@media (max-width: 900px) { .leistung-content__grid { grid-template-columns: 1fr; } .leistung-sidebar { position: static; } }
</style>
```

- [ ] **Schritt 2: leistungen/index.astro (Übersichtsseite)**

```astro
---
// src/pages/leistungen/index.astro
import BaseLayout from '../../layouts/BaseLayout.astro';
import ServiceGrid from '../../components/ServiceGrid.astro';
import CTASection from '../../components/CTASection.astro';
---
<BaseLayout
  title="Leistungen — Elektrotechnik Rodgau"
  description="Alle Leistungen von Sattler Elektrotechnik: Elektroinstallation, Smart Home/KNX, Wallbox, Service, Gewerbe, Baustrom und Beratung im Rhein-Main-Gebiet."
>
  <section style="background:var(--color-primary);padding:3rem 0;">
    <div class="container">
      <span class="label" style="color:var(--color-accent-light);">LEISTUNGEN</span>
      <h1 style="color:#fff;font-size:2rem;margin-top:0.5rem;">Was wir für Sie tun</h1>
    </div>
  </section>
  <ServiceGrid />
  <CTASection />
</BaseLayout>
```

- [ ] **Schritt 3: elektroinstallation.astro**

```astro
---
// src/pages/leistungen/elektroinstallation.astro
import LeistungLayout from '../../layouts/LeistungLayout.astro';
---
<LeistungLayout
  slug="elektroinstallation"
  faqs={[
    { q: 'Was kostet eine Elektroinstallation?', a: 'Die Kosten hängen vom Umfang ab — ein Neubau wird anders kalkuliert als eine Sanierung. Wir erstellen Ihnen ein individuelles Angebot nach einer kostenlosen Besichtigung.' },
    { q: 'Wie lange dauert eine Elektroinstallation?', a: 'Kleinere Arbeiten erledigen wir oft am selben Tag. Bei größeren Projekten wie Neubauten stimmen wir den Zeitplan mit Ihnen ab.' },
    { q: 'Arbeiten Sie auch im Altbau?', a: 'Ja, Altbausanierungen sind eines unserer Spezialgebiete. Wir prüfen die bestehende Installation und erneuern sie normgerecht.' },
  ]}
>
  <h2>Sicher, intelligent und zukunftssicher</h2>
  <p>Unser Fachbetrieb bietet Ihnen ein breites Spektrum an Elektroinstallationen — von der einfachen Steckdose bis zur kompletten Hausinstallation. Ob Neubau, Altbausanierung oder Erweiterung: Wir finden für Sie die richtige Lösung.</p>

  <h2>Unsere Installationsleistungen</h2>
  <ul>
    <li>Neuinstallationen im Neubau und Bestandsbau</li>
    <li>Altbausanierung und Leitungserneuerung</li>
    <li>Unterverteilungen und Hauptverteilungen</li>
    <li>SAT-Technik und Digitales Fernsehen</li>
    <li>Netzwerktechnik und Computer</li>
    <li>Sprechanlagen und Videotechnik</li>
    <li>Sicherheitstechnik und Alarmanlagen</li>
    <li>Telefonanlagen und Klimaanlagen</li>
    <li>Einbauküchen und Haushaltsgeräte</li>
    <li>Photovoltaik-Anschlüsse</li>
  </ul>

  <h2>Warum Sattler Elektrotechnik?</h2>
  <p>Als Innungsfachbetrieb und e-Markenbetrieb verpflichten wir uns zu einheitlichen Qualitätskriterien. Seit 2008 bilden wir Elektroniker für Energie- und Gebäudetechnik aus — Qualität beginnt bei uns mit der Ausbildung.</p>
</LeistungLayout>
```

- [ ] **Schritt 4: smart-home-knx.astro**

```astro
---
// src/pages/leistungen/smart-home-knx.astro
import LeistungLayout from '../../layouts/LeistungLayout.astro';
---
<LeistungLayout
  slug="smart-home-knx"
  faqs={[
    { q: 'Was ist KNX?', a: 'KNX ist der weltweit verbreitete Standard für Haus- und Gebäudesystemtechnik. Er vernetzt Licht, Heizung, Rollläden, Sicherheitstechnik und Hausgeräte zu einem steuerbaren Gesamtsystem.' },
    { q: 'Kann KNX nachträglich eingebaut werden?', a: 'Ja, KNX lässt sich auch in bestehende Gebäude integrieren. Wir beraten Sie zu den verschiedenen Möglichkeiten — auch mit Funk-Lösungen ohne Schlitze.' },
    { q: 'Wie bediene ich ein KNX-System?', a: 'Sie können über Schalter und Taster, ein Touchpanel, eine Fernbedienung oder per Smartphone-App steuern — je nach Konfiguration.' },
  ]}
>
  <h2>Ihr zertifizierter KNX-Partner</h2>
  <p>Als zertifizierter KNX-Partner haben wir eine spezielle Ausbildung durchlaufen und besitzen das notwendige Know-how für die Planung und Installation Ihrer Anlage. Vertrauen Sie auf unsere Erfahrung.</p>

  <h2>Was mit KNX möglich ist</h2>
  <p>Mit einem Knopfdruck startet das Radio im Badezimmer, die Heizung stellt sich auf 24 Grad ein und die Beleuchtung schafft die gewünschte Atmosphäre. Das ist kein Zukunftstraum — das ist KNX heute.</p>
  <ul>
    <li>Licht und Beleuchtungssteuerung</li>
    <li>Rollläden und Jalousien nach Lichteinfall</li>
    <li>Heizung und Klimatisierung nach Wetterdaten</li>
    <li>Sicherheitstechnik und Zutrittskontrolle</li>
    <li>Sprechanlagen und Türkommunikation (Siedle IQ)</li>
    <li>Energiemanagement und Verbrauchsüberwachung</li>
    <li>Steuerung per Smartphone von unterwegs</li>
  </ul>

  <h2>Gira Aktiv Partner</h2>
  <p>Als Gira Aktiv Partner setzen wir auf hochwertige Gira-Komponenten. Die Vernetzung und Programmierung erfolgt individuell nach Ihren Wünschen — nicht nach einer Schubladenlösung.</p>
</LeistungLayout>
```

- [ ] **Schritt 5: e-mobilitaet-wallbox.astro**

```astro
---
// src/pages/leistungen/e-mobilitaet-wallbox.astro
import LeistungLayout from '../../layouts/LeistungLayout.astro';
---
<LeistungLayout
  slug="e-mobilitaet-wallbox"
  faqs={[
    { q: 'Welche Wallbox ist die richtige für mich?', a: 'Das hängt von Ihrem Fahrzeug, dem vorhandenen Hausanschluss und Ihren Ladegewohnheiten ab. Wir beraten Sie kostenlos und empfehlen die passende Lösung.' },
    { q: 'Gibt es Förderung für Wallboxen?', a: 'Ja, es gibt verschiedene Förderprogramme — zum Beispiel von der KfW für Gewerbe oder von Ihrem Energieversorger. Wir unterstützen Sie bei der Antragstellung.' },
    { q: 'Wie lange dauert die Installation?', a: 'Eine Wallbox ist in der Regel innerhalb eines halben Tages installiert — vorausgesetzt, der Hausanschluss ist geeignet.' },
  ]}
>
  <h2>Zukunft der Mobilität zuhause laden</h2>
  <p>Elektromobilität beginnt mit der richtigen Ladeinfrastruktur. Als zertifizierter Elektrofachbetrieb installieren wir Wallboxen für Privathaushalte und Gewerbebetriebe — sicher, normgerecht und fördergerecht.</p>

  <h2>Unsere Leistungen</h2>
  <ul>
    <li>Beratung und Auswahl der passenden Wallbox</li>
    <li>Prüfung des Hausanschlusses und Zähleranlage</li>
    <li>Normgerechte Installation nach DIN VDE</li>
    <li>Ladeinfrastruktur für Firmenparkplätze und Tiefgaragen</li>
    <li>Unterstützung bei Förderanträgen</li>
    <li>Abnahme und Inbetriebnahme</li>
  </ul>

  <h2>Für Privat und Gewerbe</h2>
  <p>Ob Einfamilienhaus oder Unternehmensflotte — wir planen Ihre Ladeinfrastruktur skalierbar und zukunftssicher. Kontaktieren Sie uns für ein kostenloses Erstgespräch.</p>
</LeistungLayout>
```

- [ ] **Schritt 6: service-wartung.astro**

```astro
---
// src/pages/leistungen/service-wartung.astro
import LeistungLayout from '../../layouts/LeistungLayout.astro';
---
<LeistungLayout
  slug="service-wartung"
  faqs={[
    { q: 'Wann ist der Notdienst erreichbar?', a: 'Unser Notdienst ist an Wochenenden und Feiertagen erreichbar. Notdienstnummer: 0177 2493864.' },
    { q: 'Was ist ein E-Check?', a: 'Der E-Check ist das anerkannte Prüfsiegel für elektrische Installationen und Geräte. Wir prüfen Ihre Anlage auf Sicherheit und Normkonformität — als zertifizierter E-Check-Fachbetrieb.' },
    { q: 'Was zählt zum Kundendienst?', a: 'Unser Kundendienst schließt Elektroherde an, montiert Lampen, behebt Kurzschlüsse und ist für alle anderen elektrischen Probleme gerüstet — auch für Klimaanlagen, Rollläden und Netzwerke.' },
  ]}
>
  <h2>Unsere Arbeit endet nicht bei der Installation</h2>
  <p>Fachkompetenz, freundliche Beratung, Termintreue und gleichbleibend hohe Qualität zeichnen uns aus. Wir betreuen Sie langfristig — in allen Fragen rund um die Elektrotechnik.</p>

  <h2>Was wir für Sie erledigen</h2>
  <ul>
    <li>Klimaanlagen — Einbau, Wartung und Reparatur</li>
    <li>Elektroheizungen</li>
    <li>Telefonanlagen</li>
    <li>Garagentor-Antriebe</li>
    <li>Alarmanlagen und Sicherheitstechnik</li>
    <li>Netzwerke und IT-Infrastruktur</li>
    <li>Rollläden und Jalousien</li>
    <li>E-Check für Installationen und Geräte</li>
    <li>Kurzschlüsse beheben und Fehlerdiagnose</li>
  </ul>

  <h2>24h-Notdienst</h2>
  <p>Ein Notdienst der Ihnen auch an Wochenenden und Feiertagen zur Verfügung steht, ist nur eine unserer vielen Serviceleistungen. Im Notfall: <strong><a href="tel:+491772493864">0177 2493864</a></strong>.</p>
</LeistungLayout>
```

- [ ] **Schritt 7: gewerbe-industrie.astro**

```astro
---
// src/pages/leistungen/gewerbe-industrie.astro
import LeistungLayout from '../../layouts/LeistungLayout.astro';
---
<LeistungLayout
  slug="gewerbe-industrie"
  faqs={[
    { q: 'Welche Objektgrößen betreuen Sie?', a: 'Wir betreuen alles von der Arztpraxis bis zum Sportzentrum. Zu unseren Spezialgebieten gehört die Betreuung von Großobjekten wie Sportzentren und -hallen.' },
    { q: 'Bieten Sie Bauleitung an?', a: 'Ja, wir übernehmen die komplette Planung und Bauleitung für gewerbliche Elektroanlagen — inklusive Aufmaß, Abwicklungsdokumente und Einweisung.' },
    { q: 'Gibt es Rahmenverträge für Hausverwaltungen?', a: 'Ja, für Hausverwaltungen und Großkunden bieten wir individuelle Serviceverträge an. Sprechen Sie uns an.' },
  ]}
>
  <h2>Ihr Partner für Großprojekte</h2>
  <p>Neben Neubau und Altbausanierung gehört die Betreuung von Großobjekten wie Sportzentren und -hallen zu unseren Spezialgebieten. Dabei steht immer der umfassende Service-Gedanke im Vordergrund.</p>

  <h2>Unsere gewerblichen Leistungen</h2>
  <ul>
    <li>Elektroplanung und Projektierung</li>
    <li>Bauleitung und Abwicklungsdokumentation</li>
    <li>Gewerbliche Anlagen und Unterverteilungen</li>
    <li>Sportzentren, Hallen und Großobjekte</li>
    <li>Hausverwaltungen und Wohnanlagen</li>
    <li>Sicherheitstechnik und Zutrittssysteme</li>
    <li>Beleuchtungskonzepte für Gewerbe</li>
    <li>24h-Notdienst und Wartungsverträge</li>
  </ul>

  <h2>Zuverlässigkeit als Standard</h2>
  <p>Organisation und Abarbeitung gemäß technischen Vorgaben und gängigen Vorschriften — das ist unser Versprechen. Sprechen Sie uns für ein unverbindliches Erstgespräch an.</p>
</LeistungLayout>
```

- [ ] **Schritt 8: baustrom.astro**

```astro
---
// src/pages/leistungen/baustrom.astro
import LeistungLayout from '../../layouts/LeistungLayout.astro';
---
<LeistungLayout
  slug="baustrom"
  faqs={[
    { q: 'Wie schnell können Sie einen Baustromanschluss realisieren?', a: 'Wir erledigen alle Formalitäten termingerecht und liefern das notwendige Leihmaterial. Kontaktieren Sie uns frühzeitig für eine schnelle Umsetzung.' },
    { q: 'Vermieten Sie auch Baustromverteiler?', a: 'Ja, wir stellen Leihmaterial und Verteiler für Baustellen und Veranstaltungen bereit.' },
    { q: 'Bieten Sie Strom auch für Veranstaltungen an?', a: 'Ja, wir haben das entsprechende Equipment für Straßen- und Stadtfeste und stellen den Strom nach Vorschrift und den dementsprechenden Anschlussleistungen sicher.' },
  ]}
>
  <h2>Baustrom — schnell und zuverlässig</h2>
  <p>Auch wenn Sie Ihren Baustromanschluss in kürzester Zeit benötigen: Wir erledigen termingerecht alle Formalitäten, liefern das notwendige Leihmaterial und erstellen die Anschlüsse.</p>

  <h2>Unsere Leistungen</h2>
  <ul>
    <li>Baustromanschlüsse für Baustellen jeder Größe</li>
    <li>Erledigung aller Formalitäten mit dem Netzbetreiber</li>
    <li>Bereitstellung von Leihmaterial und Verteiler</li>
    <li>Kabelbrücken und Zubehör</li>
    <li>Strom für Straßen- und Stadtfeste</li>
    <li>Equipment nach VDE-Vorschriften</li>
  </ul>

  <h2>Für Baustellen und Veranstaltungen</h2>
  <p>Sie planen ein Straßen- oder Stadtfest? Fragen Sie uns — wir haben die entsprechenden Verteiler und das geforderte Equipment um Ihr Fest nach den Vorschriften abzusichern.</p>
</LeistungLayout>
```

- [ ] **Schritt 9: beratung.astro**

```astro
---
// src/pages/leistungen/beratung.astro
import LeistungLayout from '../../layouts/LeistungLayout.astro';
---
<LeistungLayout
  slug="beratung"
  faqs={[
    { q: 'Ist die Erstberatung kostenlos?', a: 'Ja, ein erstes Beratungsgespräch ist für Sie kostenfrei und unverbindlich. Rufen Sie uns an oder nutzen Sie das Kontaktformular.' },
    { q: 'Zu welchen Themen beraten Sie?', a: 'Wir beraten zu allen Themen rund um Elektroinstallation: Energiesparen, Erneuerbare Energien, Smart Home, Sicherheitstechnik, Beleuchtung und vieles mehr.' },
  ]}
>
  <h2>Umfassende Beratung — persönlich und kompetent</h2>
  <p>Wir beraten Sie umfassend zu allen Themen rund um die Elektroinstallation. Ob Neuplanung, Modernisierung oder Optimierung — wir stehen Ihnen mit Rat und Tat zur Seite.</p>

  <h2>Beratungsthemen</h2>
  <ul>
    <li>Energiesparen und Energieeffizienz</li>
    <li>Erneuerbare Energien und Photovoltaik</li>
    <li>Intelligentes Wohnen und Smart Home</li>
    <li>Licht und Beleuchtungsplanung</li>
    <li>Wohnraumlüftung und Hauswärmetechnik</li>
    <li>Sicherheit und Schutz</li>
    <li>Strom im Freien und Gartenbeleuchtung</li>
    <li>Komfort im Wohnbereich</li>
  </ul>

  <h2>Sprechen Sie uns an</h2>
  <p>Für alle Fragen und Wünsche stehen wir Ihnen gerne persönlich zur Verfügung. Grundsätzlich gilt bei uns: Wir finden für Sie die richtige Lösung.</p>
</LeistungLayout>
```

- [ ] **Schritt 10: Alle Seiten im Dev-Server prüfen**

```bash
npm run dev
```
Prüfe `/leistungen`, `/leistungen/smart-home-knx`, `/leistungen/service-wartung` — alle Seiten laden ohne Fehler.

- [ ] **Schritt 11: Commit**

```bash
git add src/layouts/LeistungLayout.astro src/pages/leistungen/
git commit -m "feat: LeistungLayout und alle 7 Leistungsseiten"
```

---

## Task 11: Referenzen, Über uns, Kontakt

**Files:**
- Create: `src/pages/referenzen.astro`
- Create: `src/pages/ueber-uns.astro`
- Create: `src/pages/kontakt.astro`
- Create: `src/pages/impressum.astro`
- Create: `src/pages/datenschutz.astro`

- [ ] **Schritt 1: referenzen.astro**

```astro
---
// src/pages/referenzen.astro
import BaseLayout from '../layouts/BaseLayout.astro';
import CTASection from '../components/CTASection.astro';

const projekte = [
  { titel: 'Sportzentrum Rodgau', typ: 'Gewerbe', ort: 'Rodgau', beschreibung: 'Komplette Elektroinstallation inkl. Beleuchtungsanlage und Sicherheitstechnik.' },
  { titel: 'KNX Smart Home', typ: 'Smart Home', ort: 'Offenbach', beschreibung: 'Vollvernetztes Einfamilienhaus mit KNX: Licht, Heizung, Rollläden und Sicherheit.' },
  { titel: 'Wohnanlage Sanierung', typ: 'Wohnbau', ort: 'Rodgau', beschreibung: 'Elektrosanierung einer 12-Einheiten-Anlage für eine Hausverwaltung.' },
  { titel: 'Wallbox-Flotte', typ: 'E-Mobilität', ort: 'Dreieich', beschreibung: 'Installation von 8 Wallboxen auf einem Firmenparkplatz — inkl. Lastmanagement.' },
  { titel: 'Stadtfest Stromversorgung', typ: 'Baustrom', ort: 'Rodgau', beschreibung: 'Stromversorgung und Absicherung für ein zweitägiges Stadtfest mit 5.000 Besuchern.' },
  { titel: 'Neubau EFH', typ: 'Elektroinstallation', ort: 'Obertshausen', beschreibung: 'Komplette Elektroinstallation Neubau inkl. KNX-Vorbereitung und E-Check-Abnahme.' },
];
---
<BaseLayout
  title="Referenzen — Sattler Elektrotechnik"
  description="Referenzprojekte von Sattler Elektrotechnik: Großobjekte, Smart Home, Wallbox-Installationen und mehr im Rhein-Main-Gebiet."
>
  <section style="background:var(--color-primary);padding:3rem 0;">
    <div class="container">
      <span class="label" style="color:var(--color-accent-light);">REFERENZEN</span>
      <h1 style="color:#fff;font-size:2rem;margin-top:0.5rem;">Ausgewählte Projekte</h1>
      <p style="color:rgba(255,255,255,0.75);margin-top:0.5rem;">Einblicke in unsere Arbeit — von Smart Home bis Großobjekt.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="ref-grid">
        {projekte.map(p => (
          <div class="ref-card">
            <div class="ref-card__img" aria-hidden="true"></div>
            <div class="ref-card__body">
              <span class="ref-card__type">{p.typ}</span>
              <h3>{p.titel}</h3>
              <p class="ref-card__ort">{p.ort}</p>
              <p>{p.beschreibung}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
  <CTASection />
</BaseLayout>

<style>
.ref-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.ref-card { border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; }
.ref-card__img { background: linear-gradient(135deg, var(--color-primary), var(--color-accent)); height: 140px; }
.ref-card__body { padding: 1.25rem; }
.ref-card__type { font-size: 0.75rem; font-weight: var(--font-weight-semibold); color: var(--color-accent); text-transform: uppercase; letter-spacing: 0.1em; }
.ref-card h3 { font-size: 1rem; margin: 0.375rem 0 0.25rem; }
.ref-card__ort { font-size: 0.813rem; color: var(--color-text-muted); margin-bottom: 0.5rem; }
.ref-card p { font-size: 0.875rem; color: var(--color-text-muted); line-height: 1.5; }
@media (max-width: 768px) { .ref-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 480px) { .ref-grid { grid-template-columns: 1fr; } }
</style>
```

- [ ] **Schritt 2: ueber-uns.astro**

```astro
---
// src/pages/ueber-uns.astro
import BaseLayout from '../layouts/BaseLayout.astro';
import TrustBar from '../components/TrustBar.astro';
import CTASection from '../components/CTASection.astro';

const timeline = [
  { jahr: '2003', text: 'Gründung von Sattler Elektrotechnik durch Stephan Sattler in Rodgau.' },
  { jahr: '2008', text: 'Meisterprüfung im Elektrotechnikhandwerk. Aufnahme als Innungsfachbetrieb. Beginn der Ausbildungstätigkeit.' },
  { jahr: '2010+', text: 'Zertifizierungen: KNX-Partner, Gira Aktiv Partner, e-Markenbetrieb, E-Check-Fachbetrieb.' },
  { jahr: '2016', text: 'Umzug in größere Räumlichkeiten in der Justus-von-Liebig-Straße 9 aufgrund steigender Mitarbeiterzahlen.' },
  { jahr: 'Heute', text: 'Über 20 Jahre Erfahrung, wachsendes Team, Spezialist für Elektrotechnik und KNX Smart Home im Rhein-Main-Gebiet.' },
];

const zertifikate = [
  'KNX-Partner (zertifiziert)',
  'Gira Aktiv Partner',
  'e-Markenbetrieb',
  'E-Check-Fachbetrieb',
  'Innungsfachbetrieb der Elektroinnung',
  'e-masters Mitglied',
  'Hager SystemProfi-Betrieb',
  'Partner der Feuerwehr',
  'Ausbildungsbetrieb seit 2008',
];
---
<BaseLayout
  title="Über uns — Sattler Elektrotechnik Rodgau"
  description="Sattler Elektrotechnik GmbH & Co. KG — Ihr Elektrofachbetrieb seit 2003. KNX-Partner, Gira Aktiv Partner, Innungsfachbetrieb in Rodgau."
>
  <section style="background:var(--color-primary);padding:3rem 0;">
    <div class="container">
      <span class="label" style="color:var(--color-accent-light);">ÜBER UNS</span>
      <h1 style="color:#fff;font-size:2rem;margin-top:0.5rem;">Sattler Elektrotechnik</h1>
      <p style="color:rgba(255,255,255,0.75);margin-top:0.5rem;max-width:540px;">Als Fachbetrieb der Elektroinnung bieten wir Ihnen schnelle, durchdachte Lösungen und innovative Produkte — seit 2003.</p>
    </div>
  </section>

  <section class="section">
    <div class="container about-grid">
      <div>
        <span class="label">UNSERE GESCHICHTE</span>
        <h2>Über 20 Jahre Elektrotechnik</h2>
        <p>Die Sattler Elektrotechnik GmbH & Co. KG wurde 2003 von Stephan Sattler gegründet. Nach der Meisterprüfung im Elektrotechnikhandwerk 2008 wurde das Unternehmen zum Innungsfachbetrieb — und bildet seither Elektroniker für Energie- und Gebäudetechnik aus.</p>
        <p style="margin-top:1rem;">Aufgrund steigender Mitarbeiterzahlen und weiterer Expansion bezogen wir im November 2016 unseren neuen Standort in der Justus-von-Liebig-Straße 9 in Rodgau-Jügesheim.</p>

        <h2 style="margin-top:2rem;">Unsere Entwicklung</h2>
        <div class="timeline">
          {timeline.map(t => (
            <div class="timeline__item">
              <span class="timeline__jahr">{t.jahr}</span>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
      </div>

      <aside>
        <div class="about-box">
          <span class="label">ZERTIFIKATE & PARTNER</span>
          <ul class="zertifikate">
            {zertifikate.map(z => (
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                {z}
              </li>
            ))}
          </ul>
        </div>
        <div class="about-box" style="margin-top:1.5rem;">
          <span class="label">KONTAKT</span>
          <address style="font-style:normal;font-size:0.875rem;line-height:2;">
            Justus-von-Liebig-Straße 9<br />
            63110 Rodgau-Jügesheim<br />
            <a href="tel:+496106644642">06106 644642</a><br />
            <a href="mailto:info@sattler-elektrotechnik.de">info@sattler-elektrotechnik.de</a>
          </address>
          <a href="/kontakt" class="btn-primary" style="margin-top:1rem;display:inline-block;">Jetzt Kontakt aufnehmen</a>
        </div>
      </aside>
    </div>
  </section>

  <TrustBar />
  <CTASection />
</BaseLayout>

<style>
.about-grid { display: grid; grid-template-columns: 1fr 320px; gap: 3rem; align-items: start; }
.about-grid h2 { font-size: 1.375rem; margin-bottom: 0.75rem; }
.about-grid p { color: var(--color-text-muted); line-height: 1.7; }
.timeline { display: flex; flex-direction: column; gap: 1.25rem; margin-top: 1rem; }
.timeline__item { display: grid; grid-template-columns: 60px 1fr; gap: 1rem; align-items: baseline; }
.timeline__jahr { font-weight: var(--font-weight-bold); color: var(--color-accent); font-size: 0.875rem; }
.timeline__item p { color: var(--color-text-muted); font-size: 0.938rem; line-height: 1.6; }
.about-box { background: var(--color-bg-card); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 1.5rem; }
.zertifikate { list-style: none; display: flex; flex-direction: column; gap: 0.625rem; }
.zertifikate li { display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; }
@media (max-width: 900px) { .about-grid { grid-template-columns: 1fr; } }
</style>
```

- [ ] **Schritt 3: kontakt.astro**

```astro
---
// src/pages/kontakt.astro
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout
  title="Kontakt — Sattler Elektrotechnik Rodgau"
  description="Kontakt zu Sattler Elektrotechnik: Telefon 06106 644642, Kontaktformular, 24h Notdienst 0177 2493864. Besuchen Sie uns in Rodgau."
>
  <section style="background:var(--color-primary);padding:3rem 0;">
    <div class="container">
      <span class="label" style="color:var(--color-accent-light);">KONTAKT</span>
      <h1 style="color:#fff;font-size:2rem;margin-top:0.5rem;">Sprechen Sie uns an</h1>
      <p style="color:rgba(255,255,255,0.75);margin-top:0.5rem;">Wir melden uns innerhalb von 24 Stunden — kostenlos und unverbindlich.</p>
    </div>
  </section>

  <section class="section">
    <div class="container kontakt-grid">
      <div>
        <h2>Anfrage stellen</h2>
        <form class="kontakt-form" name="kontakt" method="POST" data-netlify="true" action="/kontakt?success=true">
          <input type="hidden" name="form-name" value="kontakt" />
          <div class="form-row">
            <label for="name">Name *</label>
            <input type="text" id="name" name="name" required placeholder="Max Mustermann" />
          </div>
          <div class="form-row">
            <label for="email">E-Mail *</label>
            <input type="email" id="email" name="email" required placeholder="max@beispiel.de" />
          </div>
          <div class="form-row">
            <label for="telefon">Telefon</label>
            <input type="tel" id="telefon" name="telefon" placeholder="06106 123456" />
          </div>
          <div class="form-row">
            <label for="betreff">Betreff *</label>
            <select id="betreff" name="betreff" required>
              <option value="">Bitte wählen...</option>
              <option>Elektroinstallation</option>
              <option>Smart Home / KNX</option>
              <option>E-Mobilität / Wallbox</option>
              <option>Service & Wartung</option>
              <option>Gewerbe & Industrie</option>
              <option>Baustrom</option>
              <option>Beratung</option>
              <option>Sonstiges</option>
            </select>
          </div>
          <div class="form-row">
            <label for="nachricht">Nachricht *</label>
            <textarea id="nachricht" name="nachricht" rows="5" required placeholder="Beschreiben Sie kurz Ihr Anliegen..."></textarea>
          </div>
          <button type="submit" class="btn-primary" style="width:100%;">Anfrage absenden</button>
          <p class="form-hinweis">* Pflichtfelder. Ihre Daten werden nur zur Bearbeitung Ihrer Anfrage verwendet.</p>
        </form>
      </div>

      <aside class="kontakt-info">
        <div class="kontakt-box">
          <h3>Direktkontakt</h3>
          <div class="kontakt-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.7A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>
            <div>
              <strong>Telefon</strong>
              <a href="tel:+496106644642">06106 644642</a>
            </div>
          </div>
          <div class="kontakt-item kontakt-item--notdienst">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <div>
              <strong>24h Notdienst</strong>
              <a href="tel:+491772493864">0177 2493864</a>
            </div>
          </div>
          <div class="kontakt-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <div>
              <strong>E-Mail</strong>
              <a href="mailto:info@sattler-elektrotechnik.de">info@sattler-elektrotechnik.de</a>
            </div>
          </div>
          <div class="kontakt-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <div>
              <strong>Adresse</strong>
              <span>Justus-von-Liebig-Straße 9<br />63110 Rodgau-Jügesheim</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </section>
</BaseLayout>

<style>
.kontakt-grid { display: grid; grid-template-columns: 1fr 340px; gap: 3rem; align-items: start; }
.kontakt-grid h2 { font-size: 1.375rem; margin-bottom: 1.5rem; }
.kontakt-form { display: flex; flex-direction: column; gap: 1.25rem; }
.form-row { display: flex; flex-direction: column; gap: 0.375rem; }
.form-row label { font-size: 0.875rem; font-weight: var(--font-weight-semibold); color: var(--color-primary); }
.form-row input, .form-row select, .form-row textarea {
  padding: 0.625rem 0.875rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 0.938rem;
  font-family: var(--font-family);
  color: var(--color-text);
  background: #fff;
  transition: border-color 0.2s;
}
.form-row input:focus, .form-row select:focus, .form-row textarea:focus {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
}
.form-hinweis { font-size: 0.75rem; color: var(--color-text-muted); }
.kontakt-box { background: var(--color-bg-card); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 1.5rem; }
.kontakt-box h3 { margin-bottom: 1.25rem; }
.kontakt-item { display: flex; gap: 0.75rem; align-items: flex-start; padding: 0.75rem 0; border-bottom: 1px solid var(--color-border); }
.kontakt-item:last-child { border-bottom: none; }
.kontakt-item--notdienst { background: rgba(37,99,235,0.05); margin: 0 -1.5rem; padding: 0.75rem 1.5rem; }
.kontakt-item div { display: flex; flex-direction: column; gap: 0.125rem; }
.kontakt-item strong { font-size: 0.813rem; color: var(--color-text-muted); }
.kontakt-item a, .kontakt-item span { font-size: 0.938rem; color: var(--color-primary); font-weight: var(--font-weight-semibold); }
@media (max-width: 900px) { .kontakt-grid { grid-template-columns: 1fr; } }
</style>
```

- [ ] **Schritt 4: impressum.astro**

```astro
---
// src/pages/impressum.astro
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="Impressum" description="Impressum der Sattler Elektrotechnik GmbH & Co. KG, Rodgau.">
  <section class="section">
    <div class="container" style="max-width:700px;">
      <h1>Impressum</h1>
      <h2>Angaben gemäß § 5 TMG</h2>
      <p>Sattler Elektrotechnik GmbH & Co. KG<br />
      Justus-von-Liebig-Straße 9<br />
      63110 Rodgau-Jügesheim</p>
      <h2>Kontakt</h2>
      <p>Telefon: <a href="tel:+496106644642">06106 644642</a><br />
      E-Mail: <a href="mailto:info@sattler-elektrotechnik.de">info@sattler-elektrotechnik.de</a></p>
      <h2>Handelsregister</h2>
      <p>Registergericht: Amtsgericht Offenbach am Main<br />
      Registernummer: HRA 41800</p>
      <h2>Verantwortlich für den Inhalt</h2>
      <p>Stephan Sattler</p>
    </div>
  </section>
</BaseLayout>
<style>
h1 { margin-bottom: 1.5rem; }
h2 { font-size: 1.125rem; margin: 1.5rem 0 0.5rem; }
p { color: var(--color-text-muted); line-height: 1.7; }
</style>
```

- [ ] **Schritt 5: datenschutz.astro**

```astro
---
// src/pages/datenschutz.astro
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="Datenschutz" description="Datenschutzerklärung der Sattler Elektrotechnik GmbH & Co. KG.">
  <section class="section">
    <div class="container" style="max-width:700px;">
      <h1>Datenschutzerklärung</h1>
      <h2>1. Verantwortlicher</h2>
      <p>Sattler Elektrotechnik GmbH & Co. KG, Justus-von-Liebig-Straße 9, 63110 Rodgau-Jügesheim. E-Mail: info@sattler-elektrotechnik.de</p>
      <h2>2. Erhebung von Daten</h2>
      <p>Wir erheben personenbezogene Daten nur, wenn Sie uns diese freiwillig mitteilen — etwa über das Kontaktformular. Die Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet und nicht an Dritte weitergegeben.</p>
      <h2>3. Kontaktformular</h2>
      <p>Wenn Sie das Kontaktformular nutzen, werden Ihre Angaben (Name, E-Mail, Telefon, Nachricht) zur Bearbeitung der Anfrage gespeichert. Eine Weitergabe an Dritte findet nicht statt.</p>
      <h2>4. Google Fonts</h2>
      <p>Diese Website verwendet Google Fonts. Beim Aufruf einer Seite lädt Ihr Browser Schriftarten von Google-Servern. Dabei wird Ihre IP-Adresse an Google übermittelt. Weitere Informationen: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Datenschutzerklärung</a>.</p>
      <h2>5. Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Daten. Kontaktieren Sie uns hierfür per E-Mail.</p>
    </div>
  </section>
</BaseLayout>
<style>
h1 { margin-bottom: 1.5rem; }
h2 { font-size: 1.125rem; margin: 1.5rem 0 0.5rem; }
p { color: var(--color-text-muted); line-height: 1.7; }
</style>
```

- [ ] **Schritt 6: Commit**

```bash
git add src/pages/
git commit -m "feat: Referenzen, Über uns, Kontakt, Impressum, Datenschutz"
```

---

## Task 12: Chat-Widget

**Files:**
- Create: `src/components/ChatWidget.astro`

- [ ] **Schritt 1: ChatWidget.astro schreiben**

```astro
---
// src/components/ChatWidget.astro
import { chatTree } from '../data/chat';
---
<div id="chat-widget" class="chat">
  <button id="chat-bubble" class="chat__bubble" aria-label="Chat öffnen" aria-expanded="false">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
    <span class="chat__badge">?</span>
  </button>

  <div id="chat-panel" class="chat__panel" hidden>
    <div class="chat__header">
      <span class="chat__logo"></span>
      <span>Sattler Elektrotechnik</span>
      <button id="chat-close" class="chat__close" aria-label="Chat schließen">✕</button>
    </div>
    <div id="chat-messages" class="chat__messages"></div>
    <div id="chat-options" class="chat__options"></div>
  </div>
</div>

<script define:vars={{ chatTree }}>
const tree = Object.fromEntries(chatTree.map(n => [n.id, n]));
let current = 'start';

function render(nodeId) {
  current = nodeId;
  const node = tree[nodeId];
  if (!node) return;

  const messages = document.getElementById('chat-messages');
  const options = document.getElementById('chat-options');

  const msg = document.createElement('div');
  msg.className = 'chat__msg chat__msg--bot';
  msg.textContent = node.message;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;

  options.innerHTML = '';

  if (node.action === 'phone') {
    const btn = document.createElement('a');
    btn.href = `tel:${node.actionData}`;
    btn.className = 'chat__opt chat__opt--primary';
    btn.textContent = `☎ ${node.actionData?.replace('+49177', '0177 ').replace('+496106', '06106 ')}`;
    options.appendChild(btn);
  } else if (node.action === 'contact') {
    const btn = document.createElement('a');
    btn.href = node.actionData ?? '/kontakt';
    btn.className = 'chat__opt chat__opt--primary';
    btn.textContent = 'Zum Kontaktformular →';
    options.appendChild(btn);
  } else if (node.options) {
    node.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'chat__opt';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        const userMsg = document.createElement('div');
        userMsg.className = 'chat__msg chat__msg--user';
        userMsg.textContent = opt.label;
        messages.appendChild(userMsg);
        render(opt.next);
      });
      options.appendChild(btn);
    });
  }
}

document.getElementById('chat-bubble')?.addEventListener('click', () => {
  const panel = document.getElementById('chat-panel');
  const bubble = document.getElementById('chat-bubble');
  const hidden = panel?.hidden;
  if (panel) panel.hidden = !hidden;
  bubble?.setAttribute('aria-expanded', String(hidden));
  if (hidden && document.getElementById('chat-messages')?.children.length === 0) {
    render('start');
  }
});

document.getElementById('chat-close')?.addEventListener('click', () => {
  const panel = document.getElementById('chat-panel');
  const bubble = document.getElementById('chat-bubble');
  if (panel) panel.hidden = true;
  bubble?.setAttribute('aria-expanded', 'false');
});
</script>

<style>
.chat { position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 200; }
.chat__bubble {
  width: 56px; height: 56px;
  background: var(--color-primary);
  border: none; border-radius: 50%;
  color: #fff; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 16px rgba(30,58,95,0.4);
  position: relative;
  transition: transform 0.2s;
}
.chat__bubble:hover { transform: scale(1.05); }
.chat__badge {
  position: absolute; top: -4px; right: -4px;
  background: var(--color-accent); color: #fff;
  font-size: 0.75rem; font-weight: 700;
  width: 20px; height: 20px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
}
.chat__panel {
  position: absolute; bottom: 70px; right: 0;
  width: 320px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.15);
  overflow: hidden;
  display: flex; flex-direction: column;
}
.chat__header {
  background: var(--color-primary);
  color: #fff;
  padding: 0.875rem 1rem;
  display: flex; align-items: center; gap: 0.625rem;
  font-size: 0.875rem; font-weight: 600;
}
.chat__logo { width: 20px; height: 20px; background: var(--color-accent); border-radius: 3px; flex-shrink: 0; }
.chat__close { margin-left: auto; background: none; border: none; color: rgba(255,255,255,0.7); cursor: pointer; font-size: 1rem; }
.chat__messages {
  padding: 1rem;
  max-height: 220px;
  overflow-y: auto;
  display: flex; flex-direction: column; gap: 0.625rem;
}
.chat__msg {
  max-width: 85%;
  padding: 0.625rem 0.875rem;
  border-radius: 10px;
  font-size: 0.875rem;
  line-height: 1.5;
}
.chat__msg--bot { background: var(--color-bg-card); align-self: flex-start; border-bottom-left-radius: 3px; }
.chat__msg--user { background: var(--color-accent); color: #fff; align-self: flex-end; border-bottom-right-radius: 3px; }
.chat__options {
  padding: 0.75rem 1rem;
  display: flex; flex-direction: column; gap: 0.5rem;
  border-top: 1px solid var(--color-border);
  background: #fafafa;
}
.chat__opt {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.5rem 0.875rem;
  font-size: 0.813rem;
  font-weight: 600;
  font-family: var(--font-family);
  color: var(--color-primary);
  cursor: pointer;
  text-align: left;
  text-decoration: none;
  transition: background 0.15s;
  display: block;
}
.chat__opt:hover { background: var(--color-bg-card); }
.chat__opt--primary { background: var(--color-accent); color: #fff; border-color: var(--color-accent); text-align: center; }
.chat__opt--primary:hover { background: #1d4ed8; }
@media (max-width: 400px) { .chat__panel { width: 290px; } }
</style>
```

- [ ] **Schritt 2: Commit**

```bash
git add src/components/ChatWidget.astro
git commit -m "feat: Regelbasiertes Chat-Widget"
```

---

## Task 13: robots.txt, favicon + Build

**Files:**
- Create: `public/robots.txt`
- Create: `public/favicon.svg`

- [ ] **Schritt 1: robots.txt**

```
# public/robots.txt
User-agent: *
Allow: /
Disallow: /kontakt?success=true

Sitemap: https://www.sattler-elektrotechnik.de/sitemap-index.xml
```

- [ ] **Schritt 2: favicon.svg**

```svg
<!-- public/favicon.svg -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#1e3a5f"/>
  <polygon points="18,4 8,18 16,18 14,28 24,14 16,14" fill="#2563eb"/>
</svg>
```

- [ ] **Schritt 3: Production Build ausführen**

```bash
npm run build
```
Erwartung: `dist/` wird erstellt ohne Fehler. Alle Seiten im Output vorhanden.

- [ ] **Schritt 4: Preview prüfen**

```bash
npm run preview
```
Öffne `http://localhost:4321` — alle Seiten, Navigation, Chat-Widget und Dropdowns funktionieren.

- [ ] **Schritt 5: Finaler Commit**

```bash
git add public/ 
git commit -m "feat: robots.txt, favicon — Website vollständig"
```

---

## Checkliste nach Fertigstellung

- [ ] Alle 13 Seiten erreichbar und fehlerfrei
- [ ] Navigation: Dropdown funktioniert auf Desktop, Hamburger auf Mobile
- [ ] Chat-Widget: Entscheidungsbaum durchklickbar
- [ ] Kontaktformular: Netlify Forms Attribut gesetzt
- [ ] `npm run build` ohne Fehler
- [ ] Sitemap unter `/sitemap-index.xml` erreichbar
- [ ] Schema.org im `<head>` jeder Seite vorhanden
- [ ] Keine Emojis im UI
