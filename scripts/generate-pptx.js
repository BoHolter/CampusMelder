/**
 * Genereert docs/Campus-Melder-Presentatie.pptx
 * Run: node scripts/generate-pptx.js
 *
 * Volledige presentatie: opdracht-uitleg (Word) + live demo / screencast.
 */
const path = require('path');
const PptxGenJS = require('pptxgenjs');

const OUT = path.join(__dirname, '..', 'docs', 'Campus-Melder-Presentatie.pptx');
const SHOTS = path.join(__dirname, '..', 'docs', 'screenshots');

const COLORS = {
  bg: '0F2A1F',
  bgAlt: '163528',
  card: '1C4333',
  accent: '7CDBA0',
  accentSoft: 'A8E6C3',
  text: 'F4F7F5',
  muted: 'B7C9BF',
  warn: 'F0C674',
  white: 'FFFFFF',
};

const pptx = new PptxGenJS();
pptx.defineLayout({ name: 'WIDE', width: 13.333, height: 7.5 });
pptx.layout = 'WIDE';
pptx.author = 'Campus Melder';
pptx.title = 'Campus Melder — Presentatie';
pptx.subject = 'ROC van Flevoland — Mobile App opdracht';

function baseSlide(title, opts = {}) {
  const s = pptx.addSlide();
  s.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: '100%',
    h: '100%',
    fill: { color: COLORS.bg },
  });
  s.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 0.18,
    h: '100%',
    fill: { color: COLORS.accent },
  });
  if (title) {
    s.addText(title, {
      x: 0.55,
      y: opts.titleY ?? 0.32,
      w: 12.2,
      h: 0.55,
      fontSize: opts.titleSize ?? 26,
      fontFace: 'Calibri',
      bold: true,
      color: COLORS.text,
    });
  }
  return s;
}

function bullets(slide, items, opts = {}) {
  slide.addText(
    items.map((t) => ({
      text: t,
      options: { bullet: true, breakLine: true },
    })),
    {
      x: opts.x ?? 0.7,
      y: opts.y ?? 1.1,
      w: opts.w ?? 11.8,
      h: opts.h ?? 5.6,
      fontSize: opts.fontSize ?? 18,
      fontFace: 'Calibri',
      color: COLORS.text,
      paraSpaceAfter: opts.gap ?? 8,
    }
  );
}

function tipBox(slide, text, opts = {}) {
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: opts.x ?? 0.7,
    y: opts.y ?? 5.5,
    w: opts.w ?? 11.8,
    h: opts.h ?? 1.3,
    fill: { color: COLORS.card },
    rectRadius: 0.1,
  });
  slide.addText(text, {
    x: (opts.x ?? 0.7) + 0.25,
    y: (opts.y ?? 5.5) + 0.25,
    w: (opts.w ?? 11.8) - 0.5,
    h: (opts.h ?? 1.3) - 0.45,
    fontSize: opts.fontSize ?? 15,
    fontFace: 'Calibri',
    color: opts.color ?? COLORS.accentSoft,
  });
}

function card(slide, x, y, w, h, title, body) {
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x,
    y,
    w,
    h,
    fill: { color: COLORS.card },
    rectRadius: 0.1,
  });
  slide.addText(title, {
    x: x + 0.25,
    y: y + 0.2,
    w: w - 0.5,
    h: 0.4,
    fontSize: 16,
    fontFace: 'Calibri',
    bold: true,
    color: COLORS.accent,
  });
  slide.addText(body, {
    x: x + 0.25,
    y: y + 0.65,
    w: w - 0.5,
    h: h - 0.9,
    fontSize: 14,
    fontFace: 'Calibri',
    color: COLORS.text,
  });
}

function shotSlide(title, caption, fileName, opts = {}) {
  const file = path.join(SHOTS, fileName);
  const s = baseSlide(title);
  s.addText(caption, {
    x: 0.7,
    y: 0.95,
    w: 12,
    h: 0.4,
    fontSize: 14,
    fontFace: 'Calibri',
    color: COLORS.muted,
  });
  s.addImage({
    path: file,
    x: opts.x ?? 1.2,
    y: opts.y ?? 1.45,
    w: opts.w ?? 10.9,
    h: opts.h ?? 5.6,
    sizing: { type: 'contain', w: opts.w ?? 10.9, h: opts.h ?? 5.6 },
  });
  return s;
}

function twoColShot(title, leftCaption, leftFile, rightCaption, rightFile) {
  const s = baseSlide(title);
  s.addText(leftCaption, {
    x: 0.5,
    y: 1.0,
    w: 6.0,
    h: 0.4,
    fontSize: 13,
    fontFace: 'Calibri',
    color: COLORS.muted,
  });
  s.addImage({
    path: path.join(SHOTS, leftFile),
    x: 0.45,
    y: 1.45,
    w: 6.1,
    h: 5.5,
    sizing: { type: 'contain', w: 6.1, h: 5.5 },
  });
  s.addText(rightCaption, {
    x: 6.8,
    y: 1.0,
    w: 6.0,
    h: 0.4,
    fontSize: 13,
    fontFace: 'Calibri',
    color: COLORS.muted,
  });
  s.addImage({
    path: path.join(SHOTS, rightFile),
    x: 6.75,
    y: 1.45,
    w: 6.1,
    h: 5.5,
    sizing: { type: 'contain', w: 6.1, h: 5.5 },
  });
  return s;
}

// =============================================================================
// 1. TITEL
// =============================================================================
{
  const s = pptx.addSlide();
  s.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: '100%',
    h: '100%',
    fill: { color: COLORS.bg },
  });
  s.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: '100%',
    h: 0.14,
    fill: { color: COLORS.accent },
  });
  s.addText('ROC van Flevoland', {
    x: 0.8,
    y: 1.6,
    w: 11.5,
    h: 0.4,
    fontSize: 16,
    fontFace: 'Calibri',
    color: COLORS.muted,
  });
  s.addText('CAMPUS MELDER', {
    x: 0.8,
    y: 2.15,
    w: 11.5,
    h: 0.85,
    fontSize: 48,
    fontFace: 'Calibri',
    bold: true,
    color: COLORS.accent,
  });
  s.addText('Presentatie · live demo · screencast', {
    x: 0.8,
    y: 3.1,
    w: 11.5,
    h: 0.45,
    fontSize: 24,
    fontFace: 'Calibri',
    color: COLORS.text,
  });
  s.addText(
    'Expo · React Native · TypeScript   ·   PC-API + dashboard   ·   Camera · Sync · Notificatie + trillen',
    {
      x: 0.8,
      y: 6.4,
      w: 11.5,
      h: 0.4,
      fontSize: 14,
      fontFace: 'Calibri',
      color: COLORS.muted,
    }
  );
}

// =============================================================================
// 2. AGENDA
// =============================================================================
{
  const s = baseSlide('Agenda');
  const items = [
    ['01', 'Wat is Campus Melder? (idee + must-haves)'],
    ['02', 'Waarom React Native / Expo / TypeScript'],
    ['03', 'Architectuur: telefoon ↔ PC-API'],
    ['04', 'Live screencast — 5 demo’s'],
    ['05', 'usePcNotifications & waarom polling'],
    ['06', 'Kleine live code-aanpassing'],
    ['07', 'Slaagcriteria & afronding'],
  ];
  items.forEach((row, i) => {
    const y = 1.15 + i * 0.75;
    s.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: 0.7,
      y,
      w: 11.8,
      h: 0.62,
      fill: { color: COLORS.card },
      rectRadius: 0.08,
    });
    s.addText(row[0], {
      x: 0.95,
      y: y + 0.12,
      w: 0.8,
      h: 0.4,
      fontSize: 18,
      fontFace: 'Calibri',
      bold: true,
      color: COLORS.accent,
    });
    s.addText(row[1], {
      x: 1.9,
      y: y + 0.14,
      w: 10.2,
      h: 0.4,
      fontSize: 18,
      fontFace: 'Calibri',
      color: COLORS.text,
    });
  });
}

// =============================================================================
// 3. WAT IS HET
// =============================================================================
{
  const s = baseSlide('Wat is Campus Melder?');
  bullets(
    s,
    [
      'Studenten/medewerkers melden een probleem op de campus (kapotte stoel, lekkage, graffiti, …)',
      'Foto maken → korte beschrijving → versturen',
      'Facility volgt status op telefoon én op het PC-dashboard',
      'Feedback: trillen + notificatie bij succes / status / bericht vanaf PC',
    ],
    { y: 1.1, h: 3.2 }
  );
  card(
    s,
    0.7,
    4.5,
    3.7,
    2.3,
    'Camera',
    'Foto bij nieuwe melding (expo-image-picker)'
  );
  card(
    s,
    4.7,
    4.5,
    3.7,
    2.3,
    'Internet / wifi',
    'Sync met lokale PC-API op poort 3001'
  );
  card(
    s,
    8.7,
    4.5,
    3.7,
    2.3,
    'Trillen + notificatie',
    'Haptics + statusbalk via polling'
  );
}

// =============================================================================
// 4. MUST / NICE / SCOPE
// =============================================================================
{
  const s = baseSlide('Wensen & scope');
  card(
    s,
    0.55,
    1.15,
    4.0,
    5.6,
    'Must-haves',
    '• Melding met titel, categorie, locatie, beschrijving\n• Foto via camera/galerij\n• Sync via internet (ophalen + versturen)\n• Trillen + notificatie bij succes\n• Overzicht + detail + status\n• Presenteerbaar op device'
  );
  card(
    s,
    4.75,
    1.15,
    4.0,
    5.6,
    'Nice-to-haves',
    '• Categorieën filteren\n• Locatie als tekst (geen GPS)\n• Offline-foutmelding + lokaal opslaan'
  );
  card(
    s,
    8.95,
    1.15,
    3.9,
    5.6,
    'Niet in scope',
    '• Accounts / inloggen\n• Firebase / FCM cloud-push\n• Productie-database\n\nWél: lokale statusbalk-notificatie + trillen via polling'
  );
}

// =============================================================================
// 5. WAAROM REACT NATIVE
// =============================================================================
{
  const s = baseSlide('Waarom Expo / React Native?');
  const rows = [
    [
      { text: 'Optie', options: { bold: true, color: COLORS.bg } },
      { text: 'Wat het is', options: { bold: true, color: COLORS.bg } },
      { text: 'Keuze', options: { bold: true, color: COLORS.bg } },
    ],
    [
      'Expo + React Native',
      'Cross-platform · Expo Go · native modules',
      'GEKOZEN — snel demo, camera/trillen, één codebase, past bij TS',
    ],
    [
      'Native Android (Kotlin)',
      'Echte Android-app in Android Studio',
      'Sterk, maar alleen Android + meer setup/tijd',
    ],
    [
      'Flutter (Dart)',
      'Cross-platform van Google',
      'Goede UI, maar extra taal buiten lescontext',
    ],
    [
      'PWA (browser)',
      'Website “als app”',
      'Camera/trillen zwakker — minder overtuigende hardware-demo',
    ],
  ];
  s.addTable(rows, {
    x: 0.55,
    y: 1.15,
    w: 12.2,
    colW: [3.2, 4.3, 4.7],
    border: [
      { pt: 0.5, color: '2A5040' },
      { pt: 0.5, color: '2A5040' },
      { pt: 0.5, color: '2A5040' },
      { pt: 0.5, color: '2A5040' },
    ],
    fontFace: 'Calibri',
    fontSize: 13,
    color: COLORS.text,
    fill: { color: COLORS.card },
    align: 'left',
    valign: 'middle',
  });
  tipBox(
    s,
    '“Native” bij ons = native UI + hardware via Expo (camera, vibratie, notifications) — geen eigen Kotlin/Swift-code.',
    { y: 5.85, h: 1.1, color: COLORS.warn }
  );
}

// =============================================================================
// 6. WAAROM TYPESCRIPT
// =============================================================================
{
  const s = baseSlide('Waarom TypeScript?');
  bullets(
    s,
    [
      'TypeScript = JavaScript + types → minder fouten, makkelijker uitleggen (Melding, statussen, API)',
      'Past bij React Native / Expo (standaard in tutorials & schoolcontext)',
      'Zelfde denkwijze als de PC-server in Node.js',
      'Niet gekozen: Kotlin (alleen Android), Dart (Flutter), Swift (alleen iOS)',
    ],
    { y: 1.2, h: 3.5 }
  );
  tipBox(
    s,
    'Stack: app = Expo + React Native + TypeScript · PC = Express (Node) + JSON · data = meldingen.json + AsyncStorage',
    { y: 5.2, h: 1.5 }
  );
}

// =============================================================================
// 7. ARCHITECTUUR
// =============================================================================
{
  const s = baseSlide('Architectuur — telefoon ↔ PC');
  s.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.7,
    y: 1.3,
    w: 5.4,
    h: 3.6,
    fill: { color: COLORS.card },
    rectRadius: 0.12,
  });
  s.addText('TELEFOON', {
    x: 0.95,
    y: 1.55,
    w: 4.9,
    h: 0.4,
    fontSize: 18,
    bold: true,
    color: COLORS.accent,
    fontFace: 'Calibri',
  });
  s.addText(
    'Expo Go (Android)\nHome · Nieuw · Detail\nCamera / galerij\nAsyncStorage (offline)\nusePcNotifications (poll 4s)\nsuccessFeedback → trillen + statusbalk',
    {
      x: 0.95,
      y: 2.15,
      w: 4.9,
      h: 2.5,
      fontSize: 15,
      color: COLORS.text,
      fontFace: 'Calibri',
    }
  );

  s.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 7.2,
    y: 1.3,
    w: 5.4,
    h: 3.6,
    fill: { color: COLORS.card },
    rectRadius: 0.12,
  });
  s.addText('PC', {
    x: 7.45,
    y: 1.55,
    w: 4.9,
    h: 0.4,
    fontSize: 18,
    bold: true,
    color: COLORS.accent,
    fontFace: 'Calibri',
  });
  s.addText(
    'Express API :3001\nDashboard in de browser\nmeldingen.json\npending-notifications.json\nPOST/PATCH meldingen\nPOST /api/notify · GET /pending',
    {
      x: 7.45,
      y: 2.15,
      w: 4.9,
      h: 2.5,
      fontSize: 15,
      color: COLORS.text,
      fontFace: 'Calibri',
    }
  );

  tipBox(
    s,
    'Zelfde wifi: telefoon ↔ http://<pc-ip>:3001   ·   Dashboard: http://localhost:3001\n(Expo-tunnel: zelfde host als Metro, /api via proxy — zie config.ts)',
    { y: 5.3, h: 1.5 }
  );
}

// =============================================================================
// 8. FLOW MELDING
// =============================================================================
{
  const s = baseSlide('Flow — melding telefoon → PC');
  bullets(
    s,
    [
      '1. Formulier + foto in nieuw.tsx (titel, categorie, locatie, beschrijving)',
      '2. Validatie: titel + beschrijving + foto verplicht',
      '3. syncMelding → HTTP POST /api/meldingen',
      '4. Server schrijft naar meldingen.json',
      '5. Dashboard toont melding live (met foto bovenaan)',
      '6. successFeedback: trillen + bevestigingsscherm',
      'Offline: foutmelding → “Lokaal opslaan” (AsyncStorage), geen sync',
    ],
    { y: 1.15, fontSize: 17 }
  );
}

// =============================================================================
// 9. FLOW NOTIFICATIE
// =============================================================================
{
  const s = baseSlide('Flow — notificatie PC → telefoon');
  bullets(
    s,
    [
      '1. Dashboard: knop “Stuur notificatie”',
      '2. Browser POST /api/notify → pending-notifications.json',
      '3. App (usePcNotifications) pollt elke 4s GET /api/notify/pending',
      '4. Server geeft wachtrij terug en leegt die',
      '5. App: lokale systeemnotificatie (statusbalk) + trillen',
      'Geen Firebase / FCM — bewust buiten scope; werkt in Expo Go',
    ],
    { y: 1.15, h: 3.8, fontSize: 17 }
  );
  tipBox(
    s,
    'Dashboard  →  POST /api/notify  →  pending-notifications.json\nTelefoon   →  GET /api/notify/pending (elke 4s)  →  statusbalk + vibratie',
    { y: 5.2, h: 1.6, fontSize: 15 }
  );
}

// =============================================================================
// 10. SCREENCAST INTRO
// =============================================================================
{
  const s = baseSlide('Screencast — wat we live laten zien');
  const checks = [
    ['1', 'Melding met foto → verschijnt op PC-dashboard'],
    ['2', 'Wifi uit → foutmelding + lokaal opslaan'],
    ['3', 'Notificatie vanaf dashboard → binnenkomend + trillen'],
    ['4', 'usePcNotifications uitleggen + waarom polling'],
    ['5', 'Kleine live code-aanpassing'],
  ];
  checks.forEach((row, i) => {
    const y = 1.2 + i * 0.95;
    s.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: 0.7,
      y,
      w: 11.8,
      h: 0.8,
      fill: { color: COLORS.card },
      rectRadius: 0.08,
    });
    s.addText(row[0], {
      x: 0.95,
      y: y + 0.18,
      w: 0.6,
      h: 0.45,
      fontSize: 22,
      bold: true,
      fontFace: 'Calibri',
      color: COLORS.accent,
    });
    s.addText(row[1], {
      x: 1.7,
      y: y + 0.2,
      w: 10.4,
      h: 0.45,
      fontSize: 20,
      fontFace: 'Calibri',
      color: COLORS.text,
    });
  });
}

// =============================================================================
// 11. SCREENCAST SETUP
// =============================================================================
{
  const s = baseSlide('Screencast — opname-setup');
  bullets(
    s,
    [
      'PC-scherm opnemen (Win+G / OBS) + telefoon ernaast of via scrcpy / Expo web preview',
      'Server aan: node server  →  dashboard http://localhost:3001',
      'Expo Go open op telefoon (zelfde wifi OF Expo-tunnel-link uit terminal)',
      'Notificaties toestaan voor Expo Go vóór je begint',
      'Lay-out: links telefoon, rechts browser-dashboard — beide zichtbaar in beeld',
      'Duur: ± 3–5 minuten; praat hardop wat je op het scherm ziet',
    ],
    { y: 1.15, h: 4.2 }
  );
  tipBox(
    s,
    'Live links: Expo-QR/tunnel uit `npx expo start` · Dashboard: localhost:3001 · Telefoon-API: http://<pc-ip>:3001',
    { y: 5.6, h: 1.2, color: COLORS.warn }
  );
}

// =============================================================================
// 12. DEMO 1
// =============================================================================
{
  const s = baseSlide('Demo 1 — Melding met foto op dashboard');
  bullets(
    s,
    [
      'Op telefoon: Nieuwe melding → foto → versturen',
      'Op telefoon: bevestiging + melding bovenaan in de lijst',
      'Op PC: zelfde melding met foto zichtbaar op dashboard',
      'Zeg hardop: “foto en titel staan bovenaan op het dashboard”',
    ],
    { y: 1.15, h: 3.5 }
  );
  tipBox(
    s,
    'Screencast-tip: eerst versturen op telefoon, dan meteen naar browser panen zodat de nieuwe kaart in beeld komt.',
    { y: 5.3, h: 1.4 }
  );
}

shotSlide(
  'Bewijs — melding met foto op dashboard',
  'Wat je ziet: “Lekkage bij toilet A2” bovenaan, status NIEUW, foto links.',
  '02-melding-met-foto.png'
);

shotSlide(
  'Bewijs — melding bovenaan na sync',
  'Test T3/T11: nieuwe melding met foto staat als eerste in de lijst.',
  'T3-T11-melding-bovenaan-met-foto.png'
);

// =============================================================================
// 13. DEMO 2 WIFI
// =============================================================================
{
  const s = baseSlide('Demo 2 — Wifi uit');
  bullets(
    s,
    [
      'Wifi / vliegtuigmodus aan → melding versturen',
      'Op het scherm: fout “Kan de PC-API niet bereiken…”',
      'Keuze: “Lokaal opslaan” → AsyncStorage, app crasht niet',
      'Wifi weer aan → opnieuw versturen / sync tonen',
      'Zeg hardop: “zonder netwerk krijg ik een duidelijke fout en kan ik lokaal bewaren”',
    ],
    { y: 1.15, h: 4.0 }
  );
  tipBox(
    s,
    'Geen vaste PC-screenshot hiervoor — dit is telefoon-UI. In de screencast: wifi-icoon + foutalert in beeld.',
    { y: 5.5, h: 1.3, color: COLORS.warn }
  );
}

// =============================================================================
// 14. DEMO 3 NOTIFICATIE
// =============================================================================
{
  const s = baseSlide('Demo 3 — Notificatie PC → telefoon + trillen');
  bullets(
    s,
    [
      'App open houden op de telefoon (Expo Go actief)',
      'Dashboard: titel/bericht invullen → “Stuur notificatie”',
      'Binnen ~4 seconden: banner/statusbalk + telefoon trilt',
      'Toon beide kanten: klik op PC én ontvangst op telefoon',
      'Zeg hardop: “ik zie de notificatie en voel het trillen”',
    ],
    { y: 1.15, h: 4.0 }
  );
  tipBox(
    s,
    'Als Android om toestemming vraagt: Sta toe. Zonder permissie geen statusbalk-melding.',
    { y: 5.5, h: 1.2 }
  );
}

twoColShot(
  'Bewijs — dashboard notificatie versturen',
  'Paneel “Notificatie naar telefoon” + API online',
  '01-dashboard-overview.png',
  'Klaar om te versturen (polling, geen cloud-push)',
  'T8-dashboard-stuur-notificatie.png'
);

shotSlide(
  'Bewijs — notificatie verstuurd vanaf PC',
  'Toast: “Notificatie in wachtrij — houd de app open”. Telefoon pikt op via polling.',
  '04-notificatie-wachtrij-toast.png'
);

// =============================================================================
// 15. usePcNotifications
// =============================================================================
{
  const s = baseSlide('usePcNotifications — hoe werkt het?');
  bullets(
    s,
    [
      'Hook in _layout.tsx — actief zolang de app geladen/klaar is',
      'setInterval 4000 ms → fetchPendingNotifications()',
      'Alleen als AppState === “active” (geen nutteloze polls op achtergrond)',
      'Per bericht: successFeedback(title, body) → vibratie + lokale notificatie',
      'Cleanup: clearInterval + AppState-listener weg bij unmount',
    ],
    { y: 1.1, h: 3.3, fontSize: 17 }
  );
  s.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.7,
    y: 4.5,
    w: 11.8,
    h: 2.3,
    fill: { color: COLORS.card },
    rectRadius: 0.1,
  });
  s.addText(
    '// app/hooks/usePcNotifications.ts\nvoid poll();\nconst id = setInterval(() => { void poll(); }, 4000);\n// poll → GET /api/notify/pending → successFeedback()',
    {
      x: 0.95,
      y: 4.75,
      w: 11.3,
      h: 1.85,
      fontSize: 16,
      fontFace: 'Consolas',
      color: COLORS.accentSoft,
    }
  );
}

// =============================================================================
// 16. WAAROM POLLING
// =============================================================================
{
  const s = baseSlide('Waarom polling (geen FCM / cloud-push)?');
  const rows = [
    [
      { text: 'Aanpak', options: { bold: true, color: COLORS.bg } },
      { text: 'Voordeel', options: { bold: true, color: COLORS.bg } },
      { text: 'Nadeel / waarom niet', options: { bold: true, color: COLORS.bg } },
    ],
    [
      'Polling + lokale notificatie',
      'Werkt in Expo Go; statusbalk-look; geen cloud-keys',
      'Alleen als de app open/actief is',
    ],
    [
      'FCM / APNs (echte push)',
      'Werkt op achtergrond',
      'Buiten scope; keys/cloud; niet in Expo Go Android',
    ],
  ];
  s.addTable(rows, {
    x: 0.7,
    y: 1.3,
    w: 11.8,
    colW: [3.6, 4.1, 4.1],
    border: [
      { pt: 0.5, color: '2A5040' },
      { pt: 0.5, color: '2A5040' },
      { pt: 0.5, color: '2A5040' },
      { pt: 0.5, color: '2A5040' },
    ],
    fontFace: 'Calibri',
    fontSize: 14,
    color: COLORS.text,
    fill: { color: COLORS.card },
    align: 'left',
    valign: 'middle',
  });
  tipBox(
    s,
    'Keuze past bij de opdracht: lokale PC + wifi-demo. Push via externe server staat bewust buiten scope (inventarisatie).',
    { y: 4.8, h: 1.8, color: COLORS.warn }
  );
}

// =============================================================================
// 17. LIVE CODE
// =============================================================================
{
  const s = baseSlide('Demo 5 — kleine live code-aanpassing');
  bullets(
    s,
    [
      'Kies iets kleins en zichtbaars (knoptekst, titel, poll-interval commentaar)',
      'Wijzig → save → Expo herlaadt → effect op het scherm laten zien',
      'Koppel terug: “dit is TypeScript / Expo Router / onze hook”',
      'Houd het kort — 30–60 seconden is genoeg',
      'Voorbeeld: in usePcNotifications 4000 → 2000 en zeg “nu sneller gepolld”',
    ],
    { y: 1.15 }
  );
}

// =============================================================================
// 18. EXTRA BEWIJS STATUS
// =============================================================================
shotSlide(
  'Extra — status wijzigen op dashboard',
  'Wat je ziet: status “in behandeling” na klik op het PC-dashboard (T10).',
  'T10-status-in-behandeling.png'
);

shotSlide(
  'Extra — API online op dashboard',
  'Health-check / API online-indicator op het PC-dashboard (T2).',
  'T2-dashboard-api-online.png'
);

// =============================================================================
// 19. SLAAGCRITERIA
// =============================================================================
{
  const s = baseSlide('Slaagcriteria — zeg wat je ziet');
  bullets(
    s,
    [
      'Niet: “useFocusEffect herlaadt” → wel: “de nieuwe melding staat bovenaan”',
      'Niet: “POST 201” → wel: “de foto staat op het dashboard”',
      'Niet: “successFeedback” → wel: “telefoon trilt en notificatie verschijnt”',
      'Rapport: alleen “OK” bij tests die je echt gedaan hebt',
      'Bewijs: screenshot, screencast, of .tsx-bestand bij de test',
    ],
    { y: 1.2 }
  );
}

// =============================================================================
// 20. CHECKLIST
// =============================================================================
{
  const s = baseSlide('Checklist vóór / tijdens presentatie');
  const checks = [
    ['☐', 'Server + dashboard open (localhost:3001)'],
    ['☐', 'Expo Go verbonden (wifi of tunnel-link)'],
    ['☐', 'Screencast: foto-melding → dashboard'],
    ['☐', 'Screencast: wifi uit + lokaal opslaan'],
    ['☐', 'Screencast: notificatie versturen én ontvangen + trillen'],
    ['☐', 'Uitleg usePcNotifications + waarom polling'],
    ['☐', 'Kleine live code-change'],
  ];
  checks.forEach((row, i) => {
    const col = i < 4 ? 0 : 1;
    const rowIdx = i % 4;
    const x = 0.55 + col * 6.35;
    const y = 1.2 + rowIdx * 1.3;
    s.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x,
      y,
      w: 6.05,
      h: 1.1,
      fill: { color: COLORS.card },
      rectRadius: 0.08,
    });
    s.addText(row[0] + '  ' + row[1], {
      x: x + 0.25,
      y: y + 0.3,
      w: 5.55,
      h: 0.55,
      fontSize: 15,
      fontFace: 'Calibri',
      color: COLORS.text,
    });
  });
}

// =============================================================================
// 21. TECHNIEK SAMENVATTING
// =============================================================================
{
  const s = baseSlide('Techniek in één slide');
  bullets(s, [
    'App: Expo + React Native + TypeScript',
    'Hardware: camera (image-picker), trillen (haptics), internet (fetch)',
    'PC: Express API + dashboard, data in meldingen.json',
    'Sync: zelfde wifi — telefoon ↔ http://<pc-ip>:3001',
    'PC → telefoon: wachtrij + polling (usePcNotifications), geen Firebase',
    'Offline: foutmelding + lokaal opslaan in AsyncStorage',
  ]);
}

// =============================================================================
// 22. EINDE
// =============================================================================
{
  const s = pptx.addSlide();
  s.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: '100%',
    h: '100%',
    fill: { color: COLORS.bg },
  });
  s.addText('Vragen?', {
    x: 0.8,
    y: 2.5,
    w: 11.5,
    h: 0.9,
    fontSize: 44,
    fontFace: 'Calibri',
    bold: true,
    color: COLORS.accent,
    align: 'center',
  });
  s.addText('Campus Melder — live demo & screencast', {
    x: 0.8,
    y: 3.6,
    w: 11.5,
    h: 0.5,
    fontSize: 20,
    fontFace: 'Calibri',
    color: COLORS.muted,
    align: 'center',
  });
  s.addText(
    'Documentatie: docs/Campus-Melder-Documentatie.docx  ·  Screenshots: docs/screenshots/',
    {
      x: 0.8,
      y: 6.3,
      w: 11.5,
      h: 0.4,
      fontSize: 13,
      fontFace: 'Calibri',
      color: COLORS.muted,
      align: 'center',
    }
  );
}

pptx
  .writeFile({ fileName: OUT })
  .then(() => {
    console.log('Geschreven:', OUT);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
