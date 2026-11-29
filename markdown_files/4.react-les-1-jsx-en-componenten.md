# React — Les 1: JSX en componenten

## Wat leer je in deze les?

In deze eerste les bouw je een webpagina met React. Je leert niet meteen allerlei nieuwe bibliotheken of ingewikkelde technieken: we vertrekken vanuit de HTML, CSS, JavaScript en TypeScript die je al kent.

Na deze les kun je:

1. In eigen woorden uitleggen wat React is, waarom we componenten gebruiken en wat *declaratief* betekent.
2. Een React-project met Vite en TypeScript aanmaken en opstarten.
3. De rol van `index.html`, `main.tsx` en `App.tsx` uitleggen.
4. Correcte JSX schrijven, met HTML-elementen, attributen en JavaScript-expressies.
5. Zelf componenten maken en ze met `import` en `export` over bestanden verdelen.
6. Een eenvoudige statische webpagina opbouwen uit meerdere componenten en stylen met CSS.
7. Veelvoorkomende fouten herkennen in VS Code, de terminal en de browser.

**Voorkennis:** HTML, CSS, functies, variabelen, objecten en `import`/`export` in JavaScript; de basis van TypeScript. React is nieuw.

**Wat doen we nog niet?** Props, events, `useState`, formulieren, API-aanvragen en routing komen in latere lessen. In deze les bouwen we een statische interface. De inhoud verandert alleen wanneer je de code wijzigt.

**Onze lesapp:** **Campus Events**, een website waarop studenten activiteiten kunnen ontdekken. Vandaag maken we de eerste statische versie. In latere lessen maken we de onderdelen herbruikbaar en voegen we interactie toe.

---

## 1. Waarom React?

### 1.1 Een webpagina met HTML, CSS en JavaScript

Je hebt al websites gemaakt met de drie basistechnologieën:

- **HTML** beschrijft de inhoud en structuur.
- **CSS** bepaalt de opmaak.
- **JavaScript** zorgt voor gedrag en interactie.

Stel dat je een website maakt met activiteiten. Elke activiteit heeft een titel, een locatie en een beschrijving. Als de website groeit, krijg je veel elementen: een navigatiebalk, activiteitenkaarten, filters, formulieren en detailpagina's.

In een gewone JavaScript-applicatie kun je HTML-elementen rechtstreeks aanpassen:

```javascript
const titleElement = document.querySelector('#page-title');

if (titleElement !== null) {
  titleElement.textContent = 'Campus Events';
}
```

Dat werkt. React is dus geen vervanging voor HTML, CSS of JavaScript, en je hebt React niet voor iedere website nodig. React helpt vooral om een grotere, veranderende interface overzichtelijk in onderdelen te organiseren.

### 1.2 Wat is React?

**React is een JavaScript-bibliotheek voor het bouwen van gebruikersinterfaces.** Je beschrijft met componenten welke interface je wilt tonen. React gebruikt die beschrijving om de elementen in de browser weer te geven.

Een eerste React-component ziet er zo uit:

```tsx
function Welcome() {
  return <h1>Welkom bij Campus Events</h1>;
}
```

Deze functie geeft geen gewone string terug. Ze geeft JSX terug: een speciale schrijfwijze waarmee je elementen in je JavaScript- of TypeScript-code beschrijft.

### 1.3 Declaratief tegenover imperatief

Bij **imperatief** programmeren schrijf je stap voor stap welke bewerkingen moeten gebeuren. Bijvoorbeeld: zoek een element, verander de tekst, maak een nieuw element en voeg dat toe.

Bij **declaratief** programmeren beschrijf je vooral welk resultaat je wilt zien. In React schrijf je bijvoorbeeld:

```tsx
function Welcome() {
  const school = 'Campus Events';

  return <h1>Welkom bij {school}</h1>;
}
```

Je beschrijft de gewenste interface. React zorgt ervoor dat die beschrijving in de browser verschijnt. Later zullen we zien hoe React de weergave opnieuw bijwerkt wanneer gegevens veranderen.

**Belangrijk:** declaratief betekent niet dat je geen JavaScript-logica meer schrijft. Je gebruikt nog steeds variabelen, functies, berekeningen en voorwaarden.

### 1.4 Wat is een component?

Een component is een **afgebakend onderdeel van een gebruikersinterface**. Denk aan een `Header`, `ActivityCard` of `Footer`.

Een mogelijke componentstructuur:

```text
App
├── Header
├── Hero
├── ActivityCard
├── UpcomingActivities
└── Footer
```

De `App`-component vormt de pagina. De kleinere componenten beschrijven elk een deel ervan. Ze kunnen in aparte bestanden staan.

Waarom is dat handig?

- **Overzicht:** je vindt de code van een onderdeel sneller terug.
- **Onderhoud:** een aanpassing aan de header staat op één duidelijke plaats.
- **Hergebruik:** dezelfde component kan later met verschillende gegevens werken.
- **Samenwerking:** onderdelen hebben herkenbare verantwoordelijkheden.

Niet elk HTML-element moet een eigen component worden. Een component is vooral nuttig wanneer het een duidelijk deel van de interface vertegenwoordigt.

### Oefening 1 — Denk in componenten

Bekijk deze beschrijving van een website:

> Bovenaan staat een titel met navigatie. Daaronder staat een welkomsttekst. In het midden zie je een uitgelichte activiteit met titel, categorie en locatie. Onderaan staan contactgegevens.

1. Welke vier componenten zou je minimaal maken?
2. Welke component vormt de volledige pagina?
3. Moet elk `<p>`-element een eigen component zijn? Verklaar.
4. Leg met je eigen woorden het verschil uit tussen een component en een gewoon HTML-element.

---

## 2. Een React-project aanmaken

We gebruiken **Vite** als ontwikkelomgeving. Vite helpt ons het project op te starten, bestanden tijdens ontwikkeling te verwerken en later een productiebuild te maken. React is de bibliotheek die onze gebruikersinterface beschrijft. Dat zijn twee verschillende rollen.

### 2.1 Controleer Node.js en npm

Open de terminal in VS Code of een andere terminal en voer uit:

```bash
node -v
npm -v
```

Gebruik een Node.js-versie die door je Vite-versie wordt ondersteund. Raadpleeg bij een versieprobleem de melding van Vite; voor recente Vite-versies is minstens Node.js 20.19 of 22.12 vereist. Gebruik bij voorkeur een recente ondersteunde LTS-versie.

### 2.2 Maak het project

Voer deze commando's uit in de map waarin je je projecten bewaart:

```bash
npm create vite@latest campus-events -- --template react-ts
cd campus-events
npm install
npm run dev
```

- `npm create vite@latest` maakt een nieuw Vite-project.
- `campus-events` is de naam van de projectmap.
- `--template react-ts` kiest React met TypeScript.
- `npm install` installeert de afhankelijkheden.
- `npm run dev` start de ontwikkelserver.

Open de lokale URL die in de terminal verschijnt. Vaak is dit `http://localhost:5173/`, maar gebruik altijd de URL die jouw terminal toont. Bij een poortconflict kan de URL anders zijn.

**Let op:** selecteer het gewone React + TypeScript-template. Als het hulpmiddel extra keuzes toont, volg de instellingen van het lesproject. Een linter zoals ESLint of Oxlint is niet het onderwerp van deze les.

### 2.3 Wat staat er in de projectmap?

Een nieuwe Vite-app bevat onder andere:

```text
campus-events/
├── public/
├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.app.json
└── vite.config.ts
```

Afhankelijk van de gebruikte templateversie kunnen extra bestanden aanwezig zijn, zoals `App.css`, lintconfiguratiebestanden of andere configuratiebestanden.

| Bestand | Functie |
| --- | --- |
| `index.html` | HTML-pagina met het element waarin React wordt geplaatst. |
| `src/main.tsx` | Startpunt van de React-app. |
| `src/App.tsx` | Onze hoofdcomponent. |
| `src/index.css` | Algemene CSS die via JavaScript wordt geïmporteerd. |
| `package.json` | Projectinformatie, scripts en afhankelijkheden. |
| `tsconfig.app.json` | TypeScript-instellingen voor de webapp. |
| `vite.config.ts` | Configuratie van Vite. |

### 2.4 Van `index.html` naar `App.tsx`

Open `index.html`. Je vindt er een element zoals:

```html
<div id="root"></div>
<script type="module" src="/src/main.tsx"></script>
```

Het `<div>`-element is de plek waar React de app weergeeft. Het script start onze TypeScript-code.

In `src/main.tsx` zie je ongeveer deze code:

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

Lees deze code van beneden naar boven:

1. `<App />` zegt welke hoofdcomponent getoond moet worden.
2. `createRoot(...)` koppelt React aan het HTML-element met `id="root"`.
3. `render(...)` laat React de interface weergeven.
4. `StrictMode` helpt tijdens ontwikkeling bepaalde fouten of onveilige patronen zichtbaar te maken. We hoeven het nu nog niet verder te bestuderen.

Het uitroepteken in `getElementById('root')!` is een TypeScript non-null assertion in deze templatecode. Dat betekent dat we aan TypeScript aangeven dat het element bestaat. Je hoeft deze techniek hier niet zelf toe te passen; het project bevat daadwerkelijk een element met `id="root"`.

De hoofdlijn is dus:

```text
index.html
   ↓
main.tsx
   ↓
App.tsx
   ↓
JSX van App en de andere componenten
   ↓
Zichtbare elementen in de browser
```

### 2.5 Maak de startpagina schoon

Vervang de inhoud van `src/App.tsx` door:

```tsx
export default function App() {
  return (
    <main>
      <h1>Campus Events</h1>
      <p>Ontdek activiteiten op de campus.</p>
    </main>
  );
}
```

Vervang de inhoud van `src/index.css` voorlopig door:

```css
:root {
  font-family: system-ui, sans-serif;
  line-height: 1.5;
}

body {
  margin: 0;
}
```

Als `App.tsx` nog een import van `./App.css` bevat, verwijder die. Ongebruikte logo-imports en de bijbehorende startcode mogen weg. Je mag overbodige templatebestanden later verwijderen, maar verander de configuratie niet onnodig.

Bewaar `App.tsx`. De browser toont nu je eigen titel en paragraaf. Vite verwerkt wijzigingen tijdens het ontwikkelen en ververst de zichtbare pagina meestal automatisch.

### Oefening 2 — Onderzoek het startproject

1. Zoek in `index.html` naar `id="root"`.
2. Wijs in `main.tsx` aan waar `App` wordt geïmporteerd en gebruikt.
3. Verander de titel in `Mijn eerste React-website`.
4. Voeg onder de paragraaf een tweede paragraaf toe: `Deze pagina is gemaakt met React.`
5. Verander `font-family` in `index.css`. Controleer of de wijziging zichtbaar is.
6. Voer in een tweede terminal `npm run build` uit. Controleer of het project zonder fouten gebouwd wordt.

**Controle:** je kunt tonen welk bestand het startpunt is, waar de hoofdcomponent staat en hoe CSS in de app terechtkomt.

### 2.6 TypeScript afzonderlijk controleren

Vite kan je app tijdens ontwikkeling tonen zonder dat alle TypeScript-fouten al gecontroleerd zijn. Voeg daarom in `package.json` onder `scripts` een extra script toe (behoud de andere scripts):

```json
"check": "tsc -b --pretty false"
```

Voer regelmatig uit:

```bash
npm run check
npm run build
```

`check` controleert TypeScript zonder een productiebuild te maken. `build` controleert en bouwt met het gebruikelijke React-TypeScript-template de website voor productie. Een zichtbare pagina in de browser betekent niet automatisch dat de TypeScript-code foutloos is.

---

## 3. JSX: HTML-achtige code in TypeScript

### 3.1 Wat is JSX?

JSX is een schrijfwijze waarmee je in JavaScript- of TypeScript-code beschrijft welke elementen React moet weergeven.

```tsx
export default function App() {
  return <h1>Welkom!</h1>;
}
```

Dit lijkt op HTML, maar het staat in een `.tsx`-bestand. JSX wordt door de projecttools verwerkt tot JavaScript dat React kan gebruiken. De browser voert JSX niet rechtstreeks uit.

Je hebt uit TypeScript al het verschil tussen `.ts` en `.tsx` gezien:

- `.ts`: TypeScript zonder JSX.
- `.tsx`: TypeScript met JSX, bijvoorbeeld voor React-componenten.

React-componenten hoeven geen ingewikkelde TypeScript-annotaties te krijgen. De returnwaarde wordt doorgaans goed afgeleid.

### 3.2 Eén omvattend element

Een component geeft één JSX-waarde terug. Deze code is daarom fout:

```tsx
export default function App() {
  return (
    <h1>Campus Events</h1>
    <p>Welkom op onze website.</p>
  );
}
```

De twee elementen hebben geen gemeenschappelijke buitenkant. Je kunt ze in een element plaatsen:

```tsx
export default function App() {
  return (
    <main>
      <h1>Campus Events</h1>
      <p>Welkom op onze website.</p>
    </main>
  );
}
```

Wil je geen extra HTML-element toevoegen? Gebruik dan een **fragment**:

```tsx
export default function App() {
  return (
    <>
      <h1>Campus Events</h1>
      <p>Welkom op onze website.</p>
    </>
  );
}
```

Een fragment groepeert JSX-elementen zonder een extra HTML-element in de uiteindelijke pagina te plaatsen. Gebruik een betekenisvol HTML-element zoals `<main>` of `<section>` wanneer dat inhoudelijk past; gebruik een fragment wanneer je alleen moet groeperen.

### 3.3 Tags correct afsluiten

In JSX sluit je alle elementen correct af:

```tsx
function Example() {
  return (
    <section>
      <h2>Activiteit</h2>
      <p>Een interessante workshop.</p>
      <img src="/event-banner.png" alt="Aankondiging van de activiteit" />
    </section>
  );
}
```

Een element zonder afzonderlijke sluitingstag schrijf je zelfsluitend, bijvoorbeeld `<img />`, `<input />` of `<br />`. Zorg er bij afbeeldingen voor dat het bestand echt bestaat in `public/` of correct geïmporteerd wordt; anders zie je een ontbrekende afbeelding.

### 3.4 `className` in plaats van `class`

Bij gewone HTML schrijf je:

```html
<article class="activity-card">...</article>
```

In JSX schrijf je:

```tsx
<article className="activity-card">...</article>
```

`className` geeft de CSS-klasse aan. In het stylesheet gebruik je dezelfde selectienaam:

```css
.activity-card {
  padding: 1rem;
  border: 1px solid #ccc;
}
```

Nog een verschil: een `<label>` koppelen aan een invoerveld doe je in JSX met `htmlFor` in plaats van het HTML-attribuut `for`. Formulieren komen later uitgebreider aan bod.

### 3.5 JavaScript-expressies met accolades

JSX kan waarden uit JavaScript weergeven. Plaats de expressie tussen `{` en `}`:

```tsx
export default function App() {
  const title = 'Campus Events';
  const activityCount = 3;

  return (
    <main>
      <h1>{title}</h1>
      <p>Er zijn {activityCount} activiteiten gepland.</p>
      <p>Volgend jaar verwachten we {activityCount + 2} activiteiten.</p>
    </main>
  );
}
```

Tussen de accolades mag je een **expressie** schrijven, bijvoorbeeld een variabele, berekening, stringbewerking of functieaanroep die een waarde oplevert:

```tsx
<p>{'react'.toUpperCase()}</p>
<p>{10 * 2}</p>
```

Een gewone `if`-instructie schrijf je niet rechtstreeks als instructie tussen deze accolades. Die hoort bij de JavaScript-logica van je functie. Voorwaardelijke weergave behandelen we later.

Let op het verschil:

```tsx
<p>{title}</p>      // Toont de waarde van title.
<p>title</p>        // Toont letterlijk het woord title.
```

Bij attributen geldt hetzelfde principe:

```tsx
const imagePath = '/event-banner.png';

// Dynamische waarde uit een variabele:
<img src={imagePath} alt="Activiteit" />

// Gewone vaste string:
<img src="/event-banner.png" alt="Activiteit" />
```

### 3.6 Je kunt ook eigenschappen van objecten gebruiken

```tsx
export default function App() {
  const activity = {
    title: 'Workshop Git',
    location: 'Campus Kortrijk',
    capacity: 25,
  };

  return (
    <article>
      <h2>{activity.title}</h2>
      <p>Locatie: {activity.location}</p>
      <p>Maximum {activity.capacity} deelnemers</p>
    </article>
  );
}
```

Dit is gewone JavaScript met een object. TypeScript leidt de types van de eigenschappen af. We gebruiken vandaag nog geen speciale React-types om het object te beschrijven.

Je kunt niet zomaar het volledige object met `{activity}` als leesbare tekst tonen. Kies de eigenschappen die je wilt weergeven, zoals `{activity.title}`.

### Oefening 3 — Van HTML naar JSX

Zet onderstaande HTML om naar een werkende `App.tsx`. De tekst mag dezelfde blijven.

```html
<main class="page">
  <h1>Activiteiten</h1>
  <section class="activity-card">
    <h2>Workshop webdevelopment</h2>
    <p>Locatie: lokaal B204</p>
    <img src="/workshop.png" alt="Webdevelopment workshop">
  </section>
</main>
```

1. Verander de attributen die in JSX anders geschreven worden.
2. Sluit alle elementen correct af.
3. Voeg boven `return` een variabele `location` toe met waarde `'lokaal B204'` en gebruik die in JSX.
4. Voeg de variabele `participants` met waarde `18` toe en toon `Aantal deelnemers: 18`.
5. De afbeelding hoeft voor deze oefening niet aanwezig te zijn: verwijder de `<img />` tijdelijk als je geen bestand hebt. Verklaar waarom een ontbrekende afbeelding iets anders is dan een JSX-syntaxfout.

### Oefening 4 — Zoek de JSX-fouten

Onderstaande code bevat verschillende fouten. Probeer ze eerst zelf te vinden en herstel vervolgens de code:

```tsx
export default function App() {
  const eventName = 'Sportavond';

  return (
    <h1>Campus Events</h1>
    <section class="activity-card">
      <h2>eventName</h2>
      <p>Iedereen is welkom.
      <input type="text">
    </section>
  );
}
```

**Controle:** de titel van de activiteit toont `Sportavond`, er staat één hoofdtitel, en de pagina geeft geen JSX-foutmelding meer.

---

## 4. Functionele componenten maken

### 4.1 Een component is een functie

Een React-component kan een gewone JavaScript- of TypeScript-functie zijn die JSX teruggeeft:

```tsx
function Header() {
  return (
    <header>
      <h1>Campus Events</h1>
      <p>Activiteiten voor studenten</p>
    </header>
  );
}

export default function App() {
  return (
    <main>
      <Header />
      <p>Welkom op de website.</p>
    </main>
  );
}
```

De regel `<Header />` **gebruikt** de component `Header`. React roept de functie aan wanneer het de interface opbouwt. Schrijf voor eigen componenten een naam die met een hoofdletter begint.

- `<header>`: ingebouwd HTML-element.
- `<Header />`: eigen React-component.

Het is een afspraak die React nodig heeft om HTML-elementen en componenten te onderscheiden.

### 4.2 Componenten worden samengesteld

Een component mag andere componenten gebruiken:

```tsx
function Intro() {
  return <p>Ontdek wat er deze week op de campus gebeurt.</p>;
}

function Content() {
  return (
    <main>
      <Intro />
      <p>Bekijk de komende activiteiten.</p>
    </main>
  );
}

export default function App() {
  return <Content />;
}
```

`App` gebruikt `Content`, en `Content` gebruikt `Intro`. Zo ontstaat een boom van componenten.

Definieer componentfuncties op het hoogste niveau van een bestand, niet binnen een andere componentfunctie. Het **gebruiken** van een component binnen een andere component is juist de bedoeling.

### 4.3 Componenten in aparte bestanden

Zodra een onderdeel groter wordt, geven we het een eigen bestand. Maak de map `src/components` en daarin `Header.tsx`.

**`src/components/Header.tsx`**

```tsx
export default function Header() {
  return (
    <header>
      <h1>Campus Events</h1>
      <p>Activiteiten voor studenten</p>
    </header>
  );
}
```

**`src/App.tsx`**

```tsx
import Header from './components/Header';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <p>Welkom bij onze activiteiten.</p>
      </main>
    </>
  );
}
```

`export default` maakt de component beschikbaar als standaardexport van het bestand. `import Header from './components/Header'` haalt die export op. Je kent dit principe al uit JavaScript.

In dit Vite-webproject laten we de extensie `.tsx` bij lokale imports weg. Dat verschilt van de Node-oefeningen uit TypeScript Basics, waarin `.js` expliciet in het importpad stond.

### 4.4 Default export en named export

Beide vormen bestaan in JavaScript:

```tsx
// Default export:
export default function Header() {
  return <header>Campus Events</header>;
}
```

Importeren:

```tsx
import Header from './components/Header';
```

Een named export ziet er zo uit:

```tsx
// Named export:
export function Header() {
  return <header>Campus Events</header>;
}
```

Importeren met accolades:

```tsx
import { Header } from './components/Header';
```

**Gebruik in deze les één consistente stijl:** één standaardexport per componentbestand. Een bestand kan maximaal één `default`-export hebben. We kiezen dit om de eerste voorbeelden eenvoudig te houden; named exports zijn ook geldig.

### 4.5 Waarom nog geen props?

Onze eerste `ActivityCard` zal voorlopig één vaste activiteit tonen:

```tsx
export default function ActivityCard() {
  const title = 'Workshop Git & GitHub';

  return (
    <article>
      <h3>{title}</h3>
      <p>Leer de basis van versiebeheer.</p>
    </article>
  );
}
```

Die kaart werkt, maar als we `<ActivityCard />` drie keer gebruiken, tonen we driemaal dezelfde inhoud. In de volgende les leren we **props**, waarmee dezelfde component verschillende gegevens kan ontvangen. Vandaag beperken we ons tot het maken en samenstellen van componenten.

### Oefening 5 — Bouw drie componenten

Maak deze bestanden:

```text
src/
├── components/
│   ├── Header.tsx
│   ├── ActivityCard.tsx
│   └── Footer.tsx
└── App.tsx
```

**Opdracht:**

1. `Header` toont `Campus Events` en een korte ondertitel.
2. `ActivityCard` toont een artikel met als titel `Sportavond`, categorie `Sport` en locatie `Sporthal campus`.
3. `Footer` toont `Campus Events — gemaakt voor studenten`.
4. `App` importeert en gebruikt alle drie componenten, met `<main>` rond de activiteit.
5. Bewaar de titel en locatie in `ActivityCard` in afzonderlijke variabelen en toon ze met JSX-expressies.
6. Controleer dat alle componenten zichtbaar zijn. Gebruik semantische elementen als `<header>`, `<main>`, `<article>` en `<footer>`.

**Extra uitdaging:** zet de titel in `Header` in een variabele. Verander de waarde en controleer waar je wijziging zichtbaar wordt.

---

## 5. CSS gebruiken in een React-project

React verandert de CSS-regels die je al kent niet. Een CSS-bestand kun je importeren vanuit TypeScript. We zagen al dat `main.tsx` dit doet:

```tsx
import './index.css';
```

Je schrijft vervolgens gewone CSS:

```css
body {
  margin: 0;
  background: #f5f7fa;
  color: #17202a;
}

.activity-card {
  padding: 1.5rem;
  background: white;
  border: 1px solid #d8dee7;
  border-radius: 12px;
}
```

De bijbehorende component gebruikt:

```tsx
<article className="activity-card">
  <h2>Sportavond</h2>
</article>
```

Bij een gewone CSS-import worden de regels toegepast op de pagina volgens de normale CSS-cascade. Een klasse wordt dus niet automatisch lokaal beperkt tot één React-component.

Je kunt CSS over meerdere bestanden verspreiden, maar voor onze eerste les gebruiken we één overzichtelijk `index.css`-bestand. Zo gaat de aandacht naar React.

---

## 6. Fouten opsporen

Tijdens het programmeren zul je verschillende soorten fouten tegenkomen.

| Waar kijk je? | Wat vind je er? |
| --- | --- |
| **VS Code / Problems** | TypeScript-problemen, foutieve imports en andere codeproblemen. |
| **Terminal met `npm run dev`** | Problemen bij het verwerken van bestanden, zoals JSX-syntaxfouten of onvindbare modules. |
| **Browserconsole** | Runtimefouten, waarschuwingen en andere berichten. |
| **Browser / Elements** | De HTML-elementen die uiteindelijk zichtbaar zijn. |

Een handige werkwijze:

1. Lees de **eerste duidelijke foutmelding**, niet alleen de laatste regel.
2. Zoek het vermelde bestand en regelnummer op.
3. Controleer de syntaxis, de bestandsnaam en het importpad.
4. Verander één ding tegelijk.
5. Controleer opnieuw of de fout verdwenen is.

Veelvoorkomende fouten in deze les:

- `class` geschreven in plaats van `className`.
- Een element niet afgesloten.
- Twee JSX-elementen zonder omvattend element of fragment.
- Een eigen component met een kleine letter begonnen.
- Een component niet geïmporteerd of met een verkeerd pad geïmporteerd.
- `'{title}'` als letterlijke tekst geschreven in plaats van `{title}` als expressie.

### Oefening 6 — Debuggen

Ga uit van een werkend project met `Header.tsx` en `App.tsx`.

1. Verander tijdelijk `import Header from './components/Header'` in een verkeerd pad. Waar verschijnt de fout?
2. Herstel het pad en verander in de JSX `<Header />` in `<header />`. Wat zie je? Waarom is dit geen equivalent?
3. Verander in `ActivityCard` tijdelijk een sluitingstag in een verkeerde naam. Welk bestand en welke regel wijst de foutmelding aan?
4. Herstel alle fouten en voer `npm run build` uit.

Het doel is niet om bewust kapotte code te bewaren, maar om foutmeldingen te leren lezen.

---

## 7. Geïntegreerde opdracht — Campus Events, versie 1

Je bouwt nu een volledige, **statische** startpagina met meerdere componenten. Je gebruikt uitsluitend concepten die we vandaag hebben gezien. Je hoeft geen formulier, klikhandler, `useState`, props of API te gebruiken.

### 7.1 Verwacht resultaat

De pagina heeft deze structuur:

```text
┌───────────────────────────────────────────────────────┐
│ Campus Events                      Activiteiten | Info │
├───────────────────────────────────────────────────────┤
│ ONTDEK DE CAMPUS                                      │
│ Maak meer mee tijdens je studentenleven               │
│ Workshops, sport en ontmoetingen op één plaats.       │
├───────────────────────────────────────────────────────┤
│ Uitgelichte activiteit                                │
│ ┌───────────────────────────────────────────────────┐ │
│ │ WORKSHOP                                          │ │
│ │ Workshop Git & GitHub                             │ │
│ │ Leer samenwerken en versies beheren.              │ │
│ │ Locatie: Campus Kortrijk — Lokaal B204             │ │
│ │ Plaatsen: 25                                      │ │
│ └───────────────────────────────────────────────────┘ │
│                                                       │
│ Binnenkort                                            │
│ • Sportavond — Sporthal campus                        │
│ • Gastlezing AI — Aula 1                              │
│                                                       │
│ Over Campus Events                                    │
│ Ontdek laagdrempelige activiteiten voor studenten.    │
├───────────────────────────────────────────────────────┤
│ © 2026 Campus Events                                  │
└───────────────────────────────────────────────────────┘
```

De navigatielinks mogen voorlopig verwijzen naar secties binnen **dezelfde pagina** (`#activiteiten` en `#info`). We bouwen nog geen afzonderlijke pagina's en gebruiken nog geen router.

### 7.2 Bestandsstructuur

Maak deze bestanden:

```text
src/
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── ActivityCard.tsx
│   ├── UpcomingActivities.tsx
│   └── Footer.tsx
├── App.tsx
├── index.css
└── main.tsx
```

`main.tsx` blijft zoals het is. In `App.tsx` plaats je de componenten in de juiste volgorde.

### 7.3 Verplichte inhoud

**`Header`**

- De naam van de website in een duidelijk herkenbare header.
- Een navigatie met links naar `#activiteiten` en `#info`.

**`Hero`**

- Een kleine introductietekst, een grote titel en een korte beschrijving.

**`ActivityCard`**

- Eén uitgelichte activiteit: `Workshop Git & GitHub`.
- De categorie, beschrijving, locatie en het aantal beschikbare plaatsen.
- Bewaar **minstens** de titel, locatie en capaciteit in variabelen of in één object en gebruik JSX-expressies om de waarden te tonen.
- Gebruik een `<article>` en de CSS-klasse `activity-card`.

**`UpcomingActivities`**

- Een lijst met twee aankomende activiteiten: `Sportavond — Sporthal campus` en `Gastlezing AI — Aula 1`.
- Een gewone, statische HTML-lijst in JSX is voldoende. Dynamische arrays met `map` komen in les 2.

**`Footer`**

- Een afsluitende footer met copyrightregel.

**`App`**

- Importeert alle componenten.
- Bevat één hoofdelement `<main>` voor de centrale inhoud.
- Plaatst de uitgelichte activiteit in een `<section id="activiteiten">`.
- Plaatst de infosectie in een `<section id="info">`. Deze eenvoudige sectie mag rechtstreeks in `App` staan.

### 7.4 Meegeleverde basis-CSS

Kopieer onderstaande CSS naar `src/index.css`. Je mag kleuren en kleine afstanden aanpassen, maar besteed de meeste tijd aan JSX en componenten.

```css
:root {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: #1e293b;
  background: #f3f6fa;
  line-height: 1.6;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
}

a {
  color: inherit;
}

.site-header {
  background: #142c45;
  color: #fff;
}

.header-inner,
.page,
.footer-inner {
  width: min(100% - 2rem, 960px);
  margin-inline: auto;
}

.header-inner {
  min-height: 84px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
}

.brand {
  margin: 0;
  font-size: 1.5rem;
}

.site-nav {
  display: flex;
  gap: 1.25rem;
}

.site-nav a {
  text-decoration: none;
}

.site-nav a:hover,
.site-nav a:focus-visible {
  text-decoration: underline;
}

.page {
  padding-block: 2rem 4rem;
}

.hero {
  background: #dcecf9;
  padding: 2.5rem;
  border-radius: 14px;
}

.eyebrow,
.category {
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #235a8d;
}

.hero h2 {
  margin-top: 0.5rem;
  line-height: 1.2;
  font-size: clamp(1.75rem, 4vw, 2.6rem);
}

.section {
  margin-top: 2.5rem;
}

.section h2 {
  margin-bottom: 1rem;
}

.activity-card {
  background: #fff;
  border: 1px solid #d5dfea;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 16px rgb(20 44 69 / 5%);
}

.activity-card h3 {
  margin-top: 0.25rem;
}

.activity-meta {
  margin-bottom: 0;
  color: #475569;
}

.upcoming-list {
  padding-left: 1.5rem;
}

.upcoming-list li {
  margin-bottom: 0.75rem;
}

.site-footer {
  background: #142c45;
  color: #fff;
}

.footer-inner {
  padding-block: 1.5rem;
}

@media (max-width: 600px) {
  .header-inner {
    align-items: flex-start;
    flex-direction: column;
    padding-block: 1rem;
  }

  .hero {
    padding: 1.5rem;
  }
}
```

### 7.5 Controleer je resultaat

Controleer je pagina op deze punten:

- [ ] De app start met `npm run dev`.
- [ ] De header, introductie, uitgelichte activiteit, komende activiteiten en footer zijn zichtbaar.
- [ ] De componenten staan in aparte `.tsx`-bestanden.
- [ ] `App` importeert en gebruikt de componenten correct.
- [ ] De titel, locatie en capaciteit van de activiteit worden via JSX-expressies weergegeven.
- [ ] De navigatielinks springen naar de juiste secties.
- [ ] De opmaak gebruikt `className`, niet `class`.
- [ ] De browserconsole bevat geen relevante fouten.
- [ ] `npm run check` en `npm run build` worden zonder fout afgerond.

### 7.6 Optionele uitbreiding

Ben je klaar met de basis?

1. Maak een extra component `ContactInfo` en plaats die in de infosectie.
2. Voeg een extra activiteit toe aan de statische lijst.
3. Voeg een korte slogan toe onder het logo in de header.
4. Controleer de pagina op een smal browserscherm en pas de CSS waar nodig aan.

**Niet vooruitlopen:** maak vandaag nog geen `useState`, props, eventhandlers of API-aanvragen. Dat doen we stap voor stap in de volgende lessen.

---

## 8. Zelfcontrole en thuiswerk

### Kan je deze vragen beantwoorden?

1. Wat is React? Wat doet Vite?
2. Waarom kiezen we bij een grotere interface voor componenten?
3. Wat betekent declaratief programmeren?
4. Welke rol hebben `index.html`, `main.tsx` en `App.tsx`?
5. Wat is JSX? Waarom gebruiken we `.tsx`?
6. Wanneer gebruik je een fragment `<>...</>`?
7. Waarom schrijf je `className` in plaats van `class`?
8. Wat is het verschil tussen `<header>` en `<Header />`?
9. Wat is het verschil tussen `<h2>title</h2>` en `<h2>{title}</h2>`?
10. Waarom toont driemaal `<ActivityCard />` vandaag driemaal dezelfde activiteit?
11. Waar kijk je als een import niet gevonden wordt?
12. Wat controleert `npm run build` in dit project?

### Thuiswerk

Werk **Campus Events, versie 1** volledig af. Zorg voor duidelijke bestandsnamen, een werkende app en een nette componentstructuur. Lees de vragen hierboven opnieuw en probeer zonder spiekbriefje uit te leggen welk deel van de pagina door welke component gemaakt wordt.

Maak een Git-commit wanneer je werk klaar is:

```bash
git add .
git commit -m "Build static Campus Events page with React components"
```

Deze commitcommando's werken als je project al een Git-repository heeft. Controleer zo nodig met `git status`. Maak anders eerst een repository met `git init`.

Je hoeft nog niet aan je eigen eindproject te beginnen. Dat bouwen we in een latere les stapsgewijs op.
