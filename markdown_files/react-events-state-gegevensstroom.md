# React — Les 3: Events, state en gegevensstroom

## Wat leer je in deze les?

In les 1 verdeelden we een webpagina in React-componenten. In les 2 maakten we die componenten herbruikbaar met **props** en toonden we activiteiten uit een array met `map()`. Onze pagina reageert echter nog niet op wat een gebruiker doet. Een bezoeker kan geen activiteit zoeken, filteren of als favoriet bewaren.

Vandaag maken we **Campus Events interactief**. We leren wanneer React een gebruikersactie uitvoert, hoe een component informatie tussen renders onthoudt en hoe verschillende componenten met dezelfde gegevens samenwerken.

Na deze les kun je:

1. Een eventhandler aan een knop koppelen en uitleggen waarom je een functie moet **doorgeven**, niet onmiddellijk uitvoeren.
2. Met `useState` gegevens bewaren die kunnen veranderen door een gebruikersactie.
3. Uitleggen waarom een state-update een nieuwe render aanvraagt en waarom state in een render een **momentopname** is.
4. De functionele vorm van een state-update gebruiken wanneer de volgende waarde afhangt van de vorige.
5. Arrays met spread, `filter()` en `map()` bijwerken zonder bestaande state rechtstreeks te wijzigen.
6. Een **controlled** zoekveld, keuzelijst en checkbox verbinden met React-state.
7. Een callback van een parent naar een child doorgeven, zodat een actie in een child de state van de parent verandert.
8. State op een logische plek plaatsen door ze naar de dichtstbijzijnde gemeenschappelijke parent te **optillen**.
9. Een gefilterde lijst en aantallen berekenen uit bestaande state, zonder overbodige extra state.
10. De basisregels van React-hooks correct toepassen.
11. Campus Events uitbreiden met zoeken, filters, favorieten en selectie.

**Voorkennis:** React lessen 1 en 2; JavaScript-functies en callbacks, arrays, `includes`, `map`, `filter`, destructuring en spread; TypeScript-interfaces, arrays, unions en `null`.

**Nog niet in deze les:** formulieren indienen en valideren, activiteiten toevoegen of bewerken, `useEffect`, routing of API-aanvragen. Die onderwerpen volgen later. We gebruiken vandaag uitsluitend de lokale activiteiten uit `src/data/activities.ts`.

**Startpunt:** je werkende **Campus Events, versie 2**. Gebruik anders de volledige eindoplossing van les 2. Open het project en start de ontwikkelserver:

```bash
npm run dev
```

Voor de losse oefeningen mag je tijdelijk `src/App.tsx` vervangen. Zet daarna de versie van Campus Events terug voordat je aan de geïntegreerde opdracht begint. Voor typecontrole gebruiken we, zoals in de vorige lessen:

```bash
npm run check
npm run build
```

---

## 1. Events: reageren op wat een gebruiker doet

### 1.1 Wat is een event?

Een **event** is iets dat in de browser gebeurt, bijvoorbeeld:

- iemand klikt op een knop;
- een gebruiker typt in een invoerveld;
- een checkbox wordt aangevinkt;
- de waarde van een keuzelijst verandert.

In gewone JavaScript kun je met `addEventListener` reageren op zulke gebeurtenissen. In React koppel je meestal rechtstreeks in JSX een functie aan een eventprop, zoals `onClick` of `onChange`.

Maak van `src/App.tsx` tijdelijk:

```tsx
export default function App() {
  function sayHello(): void {
    console.log('Hallo vanuit React!');
  }

  return (
    <main>
      <h1>Mijn eerste React-event</h1>
      <button type="button" onClick={sayHello}>
        Zeg hallo
      </button>
    </main>
  );
}
```

Open de browserconsole en klik meerdere keren. Bij iedere klik verschijnt `Hallo vanuit React!`.

**Belangrijk:** de functie `sayHello` staat in de component, maar wordt niet tijdens het tonen van de pagina aangeroepen. React voert haar uit wanneer er daadwerkelijk geklikt wordt.

### 1.2 Een functie doorgeven of onmiddellijk uitvoeren

Vergelijk:

```tsx
<button type="button" onClick={sayHello}>Correct</button>
```

met:

```tsx
// Fout: sayHello() wordt tijdens het renderen uitgevoerd.
// <button type="button" onClick={sayHello()}>Fout</button>
```

In het eerste geval geven we een **functie** door. In het tweede geval roepen we de functie meteen aan en geven we haar resultaat door. Omdat `sayHello` niets teruggeeft, past dat resultaat bovendien niet als klikhandler.

Wil je een argument meegeven? Gebruik een nieuwe functie die React later kan aanroepen:

```tsx
export default function App() {
  function showMessage(name: string): void {
    console.log(`Welkom, ${name}!`);
  }

  return (
    <main>
      <button type="button" onClick={() => showMessage('Noor')}>
        Begroet Noor
      </button>
      <button type="button" onClick={() => showMessage('Samir')}>
        Begroet Samir
      </button>
    </main>
  );
}
```

`onClick={() => showMessage('Noor')}` betekent: **bewaar deze functie en voer haar uit wanneer er geklikt wordt**.

### 1.3 Een korte inline handler

Voor een heel eenvoudige actie mag de functie rechtstreeks in JSX staan:

```tsx
<button type="button" onClick={() => console.log('Geklikt!')}>
  Klik hier
</button>
```

Gebruik een aparte handler met een betekenisvolle naam wanneer de logica langer wordt, bijvoorbeeld `handleSelect`, `handleReset` of `toggleFavorite`.

### 1.4 Eventhandlers zijn nog geen state

Met `console.log` zien we een reactie, maar nog geen verandering op de pagina. Kijk naar dit voorbeeld:

```tsx
export default function App() {
  let count = 0;

  function handleClick(): void {
    count += 1;
    console.log(count);
  }

  return <button onClick={handleClick}>Aantal: {count}</button>;
}
```

Bij het klikken verandert de lokale variabele in de bestaande handler, maar **React weet niet dat de interface opnieuw getekend moet worden**. Het getal op de knop blijft staan. Wanneer de component later om een andere reden opnieuw rendert, wordt `count` bovendien opnieuw vanuit `0` aangemaakt.

Een gewone variabele is dus niet voldoende om veranderlijke gegevens in de interface bij te houden. Daarvoor gebruiken we **state**.

### Oefening 1 — Klikacties herkennen

Vervang `src/App.tsx` door een kleine pagina met:

1. Een titel `Mijn klikexperiment`.
2. Een knop `Toon begroeting`, die `Hallo student!` in de console schrijft.
3. Een knop `Toon activiteit`, die via een handler met een parameter `Workshop React` in de console schrijft.
4. Gebruik voor beide knoppen `type="button"`.
5. Leg uit waarom `onClick={showActivity('Workshop React')}` niet correct is.

Gebruik nog geen `useState`. De volledige oplossing staat achteraan.

---

## 2. `useState`: het geheugen van een component

### 2.1 Wat is state?

**State** is informatie die React voor een component onthoudt en die tijdens het gebruik van de app kan veranderen. Denk aan:

- het huidige aantal bij een teller;
- een zoekterm die de gebruiker heeft ingetypt;
- de vraag of een tekst zichtbaar is;
- ids van gekozen favorieten;
- een geselecteerde activiteit.

Wanneer state verandert, vraagt React een **nieuwe render** aan. React voert de component opnieuw uit om te bepalen welke interface bij de nieuwe gegevens hoort.

Dat past bij de declaratieve manier van werken die we in les 1 zagen: we beschrijven wat zichtbaar moet zijn **voor de huidige gegevens**, in plaats van zelf HTML-elementen op te zoeken en hun inhoud te wijzigen.

### 2.2 Een teller met `useState`

In React is `useState` een **hook**. Een hook laat een component een functie van React gebruiken, zoals het bewaren van state.

```tsx
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  function increase(): void {
    setCount((previous) => previous + 1);
  }

  return (
    <main>
      <h1>Mijn teller</h1>
      <p>Je hebt {count} keer geklikt.</p>
      <button type="button" onClick={increase}>
        Verhoog
      </button>
    </main>
  );
}
```

Bekijk deze regel zorgvuldig:

```tsx
const [count, setCount] = useState(0);
```

Dit is array-destructuring, die je uit JavaScript kent. `useState(0)` geeft ons twee zaken:

| Onderdeel | Betekenis |
| --- | --- |
| `0` | De beginwaarde voor de eerste render. |
| `count` | De huidige statewaarde van deze render. |
| `setCount` | De setter waarmee we React een nieuwe statewaarde laten vastleggen. |

De namen zijn niet verplicht, maar het patroon `[waarde, setWaarde]` maakt de code leesbaar.

In dit voorbeeld leidt TypeScript vanzelf af dat `count` een `number` is. Je hoeft niet overal `<number>` te schrijven wanneer het type al duidelijk is.

### 2.3 Wat gebeurt er bij één klik?

De vereenvoudigde volgorde is:

```text
Eerste render: count = 0
         ↓
Gebruiker klikt op Verhoog
         ↓
React voert increase() uit
         ↓
setCount(previous => previous + 1)
         ↓
React plant een nieuwe render
         ↓
Volgende render: count = 1
         ↓
De browser toont het nieuwe aantal
```

`setCount` past **niet** rechtstreeks de tekst in het `<p>`-element aan. React gebruikt de nieuwe state om de component opnieuw te berekenen en werkt daarna het noodzakelijke deel van de interface bij.

### 2.4 State is een momentopname

Een belangrijk verschil met gewone variabelen: de waarde `count` die je in een render leest, verandert **niet midden in diezelfde render**.

```tsx
function handleClick(): void {
  console.log('Voor:', count);
  setCount(count + 1);
  console.log('Na:', count);
}
```

Stel dat `count` op het moment van klikken `0` is. De twee `console.log`-aanroepen tonen dan allebei `0`. De setter vraagt een volgende render aan; hij verandert de huidige `count`-variabele niet met terugwerkende kracht.

Je kunt state dus bekijken als een **momentopname per render**. Eventhandlers uit die render zien de waarden die bij die render horen.

### 2.5 Een update op basis van de vorige waarde

Voor een teller is dit mogelijk:

```tsx
setCount(count + 1);
```

Maar als je de **nieuwe waarde uit de vorige waarde** wilt afleiden, gebruiken we bij voorkeur de functionele vorm:

```tsx
setCount((previous) => previous + 1);
```

Dat verschil is vooral duidelijk wanneer verschillende updates achter elkaar worden aangevraagd:

```tsx
function increaseThreeTimes(): void {
  setCount((previous) => previous + 1);
  setCount((previous) => previous + 1);
  setCount((previous) => previous + 1);
}
```

De drie functies worden in volgorde op de verwerkte state toegepast. Eén klik verhoogt het aantal daarom met **drie**. Zou je driemaal `setCount(count + 1)` aanroepen vanuit dezelfde render, dan vragen alle drie dezelfde volgende waarde aan en is het eindresultaat bij deze handeling slechts één hoger.

React kan state-updates groeperen zodat niet na iedere setter een aparte zichtbare update nodig is. De functionele vorm maakt onze bedoeling ondubbelzinnig.

### 2.6 Een boolean in state

Niet alle state is numeriek. Voor iets dat wel of niet zichtbaar is, gebruiken we een `boolean`:

```tsx
import { useState } from 'react';

export default function App() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <main>
      <button
        type="button"
        onClick={() => setIsVisible((previous) => !previous)}
      >
        {isVisible ? 'Verberg uitleg' : 'Toon uitleg'}
      </button>

      {isVisible && <p>React onthoudt of deze tekst zichtbaar moet zijn.</p>}
    </main>
  );
}
```

`!previous` draait de boolean om: `false` wordt `true` en omgekeerd. De tekst van de knop en de paragraaf volgen automatisch dezelfde state.

### Oefening 2 — Teller en toon/verberg

Maak in één `App` twee onafhankelijke onderdelen:

**Teller:** begin op `0`; knoppen `+1`, `-1`, `+3` en `Reset`. De knop `+3` gebruikt drie functionele updates of één functionele update met `previous + 3`. De knop `Reset` zet de teller terug op `0`.

**Toon/verberg:** toon aanvankelijk geen uitleg. Met één knop moet de tekst `Vandaag oefenen we met React-state.` zichtbaar en opnieuw verborgen kunnen worden. Pas ook de knoptekst aan.

Controleer of de teller blijft staan wanneer je de uitleg toont of verbergt. Waarom beïnvloeden deze twee states elkaar niet?

---

## 3. Arrays in state correct bijwerken

### 3.1 Waarom wijzigen we state niet rechtstreeks?

Uit JavaScript weet je dat arrays en objecten veranderbaar zijn. Met gewone arrays kun je `push()` gebruiken of `items[0]` vervangen. Bij React-state werken we anders: **we maken een nieuwe array of een nieuw object**.

Niet doen:

```tsx
// Stel dat favoriteIds uit useState komt:
// favoriteIds.push('a1');
// setFavoriteIds(favoriteIds);
```

Hier pas je de bestaande array aan. React krijgt daarna nog dezelfde arrayreferentie terug. Daardoor kan React besluiten dat er geen stateverandering is. Bovendien maakt directe mutatie het moeilijker om eerdere en nieuwe state betrouwbaar van elkaar te onderscheiden.

Wel doen:

```tsx
setFavoriteIds((previous) => [...previous, 'a1']);
```

Met spread (`...previous`) maken we een **nieuwe** array met alle vorige ids, gevolgd door `'a1'`.

### 3.2 TypeScript bij een lege array

Een lege array vertelt TypeScript niet welke waarden later zullen worden toegevoegd. We geven het elementtype daarom expliciet mee:

```tsx
const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
```

`favoriteIds` is nu een array met strings. Later kunnen we er bijvoorbeeld `'a1'` en `'a2'` aan toevoegen, maar geen `42`.

`useState<string[]>([])` herken je vanuit TypeScript Advanced: `<string[]>` geeft het typeargument door aan de generieke functie `useState`.

### 3.3 Toevoegen met spread, verwijderen met `filter`

Een eenvoudige lijst van gekozen ids:

```tsx
import { useState } from 'react';

export default function App() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  function addFavorite(id: string): void {
    setFavoriteIds((previous) =>
      previous.includes(id) ? previous : [...previous, id],
    );
  }

  function removeFavorite(id: string): void {
    setFavoriteIds((previous) =>
      previous.filter((favoriteId) => favoriteId !== id),
    );
  }

  return (
    <main>
      <p>Aantal favorieten: {favoriteIds.length}</p>
      <button type="button" onClick={() => addFavorite('a1')}>
        Voeg a1 toe
      </button>
      <button type="button" onClick={() => removeFavorite('a1')}>
        Verwijder a1
      </button>
    </main>
  );
}
```

`includes(id)` voorkomt hier dat hetzelfde id dubbel wordt toegevoegd. `filter()` maakt een nieuwe array met alle ids behalve het gekozen id.

### 3.4 Een favoriet aan- of uitzetten

Vaak willen we met **één knop** een favoriet toevoegen of verwijderen. We noemen dat *toggelen*:

```tsx
function toggleFavorite(id: string): void {
  setFavoriteIds((previous) =>
    previous.includes(id)
      ? previous.filter((favoriteId) => favoriteId !== id)
      : [...previous, id],
  );
}
```

Lees dit stap voor stap:

1. React geeft `previous`, de laatst verwerkte lijst met favorieten.
2. Staat `id` al in die lijst? Dan maken we een nieuwe lijst **zonder** dat id.
3. Staat `id` er nog niet in? Dan maken we een nieuwe lijst **met** dat id erbij.
4. We geven de nieuwe lijst terug aan React.

We hoeven dus niet zowel een boolean als een array bij te houden voor dezelfde favoriete activiteit. Of een activiteit favoriet is, kunnen we al bepalen met `favoriteIds.includes(activity.id)`.

### 3.5 Een item wijzigen met `map()`

`map()` is nuttig wanneer je een bestaand object in een array wilt vervangen. Dit is nog geen volledige bewerkfunctie voor onze activiteiten; die komt in les 4. Maar het onderliggende principe is vandaag al belangrijk.

```typescript
interface Task {
  id: string;
  title: string;
  done: boolean;
}

const tasks: Task[] = [
  { id: 't1', title: 'React oefenen', done: false },
  { id: 't2', title: 'Cursus nalezen', done: false },
];

const updatedTasks = tasks.map((task) =>
  task.id === 't1' ? { ...task, done: true } : task,
);
```

Het nieuwe object `{ ...task, done: true }` bevat de oude eigenschappen en vervangt alleen `done`. De oorspronkelijke array `tasks` en het oorspronkelijke taakobject voor `t1` worden niet aangepast.

Bij React-state ziet dat er zo uit **binnen een component die `tasks` en `setTasks` heeft**:

```tsx
setTasks((previous) => previous.map((task) =>
  task.id === 't1' ? { ...task, done: true } : task,
));
```

### 3.6 Wanneer bewaren we alleen een id?

Stel dat je één activiteit kunt selecteren. Bewaar dan bijvoorbeeld:

```tsx
const [selectedId, setSelectedId] = useState<string | null>(null);
```

`null` betekent: er is nog niets geselecteerd. Zodra iemand op een activiteit klikt, zetten we het id:

```tsx
setSelectedId('a2');
```

Waarom bewaren we niet het volledige activiteitobject én het id? Omdat we die informatie dan dubbel opslaan. We kunnen het huidige object later gewoon opzoeken met `find()` in onze activiteitenarray. Bij een ontbrekend id krijgen we `undefined`; dat kunnen we netjes afhandelen.

### Oefening 3 — Favorietenlijst

Gebruik tijdelijk deze data in `src/App.tsx`:

```typescript
const lessons = [
  { id: 'l1', title: 'React' },
  { id: 'l2', title: 'TypeScript' },
  { id: 'l3', title: 'Node.js' },
];
```

1. Maak `favoriteIds` als `string[]`-state met een lege array als beginwaarde.
2. Toon alle drie de lessen met `map()` en een stabiele `key`.
3. Voeg per les een knop toe die de les favoriet maakt of uit de favorieten verwijdert.
4. Toon bij iedere les de juiste knoptekst: `Bewaar` of `Verwijder favoriet`.
5. Toon boven de lijst `Favorieten: N`.
6. Controleer dat je geen dubbele ids krijgt wanneer je herhaaldelijk op dezelfde knop klikt.

**Extra controle:** voeg een knop `Wis favorieten` toe die een nieuwe lege array instelt. Geef aan waarom `favoriteIds.length = 0` niet de juiste oplossing is.

---

## 4. Controlled inputs: zoeken en filteren

### 4.1 Van een invoerveld naar React-state

Een normaal HTML-invoerveld kan zijn eigen waarde bijhouden. Bij een **controlled input** bepaalt React-state welke waarde zichtbaar is. Het invoerveld meldt wijzigingen met `onChange`; de component past vervolgens de state aan.

```tsx
import { useState } from 'react';

export default function App() {
  const [query, setQuery] = useState('');

  return (
    <main>
      <label htmlFor="search">Zoekterm</label>
      <input
        id="search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
      />
      <p>Je zoekt naar: {query}</p>
    </main>
  );
}
```

De gegevensstroom is:

```text
query (React-state)
       ↓
value={query} bepaalt de zichtbare invoerwaarde
       ↓
Gebruiker typt een teken
       ↓
onChange ontvangt het nieuwe teken / de nieuwe waarde
       ↓
setQuery(event.currentTarget.value)
       ↓
Nieuwe render met de bijgewerkte query
```

`event.currentTarget` verwijst naar het element waarop deze handler is aangesloten. Bij een tekstinput gebruiken we `.value`, en die waarde is een **string**.

**Veelgemaakte fout:** `value={query}` zonder een passende `onChange`-handler. Dan kan de gebruiker de waarde niet normaal aanpassen.

### 4.2 Waarom gebruiken we `onChange` en niet `onClick`?

We willen reageren wanneer de **inhoud** van het veld wijzigt, niet alleen wanneer iemand op het veld klikt. Met React `onChange` krijgen we bij een tekstveld de nieuwe waarde telkens wanneer de gebruiker typt.

De kleine handler uit het voorbeeld krijgt zijn TypeScript-eventtype automatisch dankzij het `onChange`-attribuut. Een expliciet `ChangeEvent<HTMLInputElement>` is hier niet nodig; die vorm komt uitgebreider terug bij formulieren in les 4.

### 4.3 Zoeken met `filter()`

We kunnen een lijst direct filteren op basis van de zoekterm:

```tsx
import { useState } from 'react';

const subjects = ['React', 'TypeScript', 'Node.js', 'Databanken'];

export default function App() {
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLowerCase();

  const visibleSubjects = subjects.filter((subject) =>
    subject.toLowerCase().includes(normalizedQuery),
  );

  return (
    <main>
      <label htmlFor="subject-query">Zoek vak</label>
      <input
        id="subject-query"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
      />
      <ul>
        {visibleSubjects.map((subject) => <li key={subject}>{subject}</li>)}
      </ul>
    </main>
  );
}
```

Door `trim()` negeren we overbodige spaties aan het begin en einde; door `toLowerCase()` maakt hoofdlettergebruik voor deze eenvoudige zoekopdracht niet uit. Omdat elke vaknaam hier uniek is, mag de naam als `key` dienen. In Campus Events gebruiken we het vaste `id`.

Merk op: `visibleSubjects` is een **gewone lokale variabele**, geen aparte state. We berekenen haar opnieuw tijdens iedere render vanuit `subjects` en `query`.

### 4.4 Een checkbox met `checked`

Een checkbox levert een boolean op via `.checked`. Gebruik bij controlled checkboxes `checked={...}`, niet `value={...}`.

```tsx
import { useState } from 'react';

export default function App() {
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  return (
    <label>
      <input
        type="checkbox"
        checked={onlyAvailable}
        onChange={(event) => setOnlyAvailable(event.currentTarget.checked)}
      />
      Alleen activiteiten met vrije plaatsen
    </label>
  );
}
```

Wanneer de checkbox uit staat, is `onlyAvailable` gelijk aan `false`. Wanneer hij aangevinkt is, wordt de state `true`.

### 4.5 Een categorie kiezen met `<select>`

Een keuzelijst werkt vergelijkbaar met een tekstinput:

```tsx
import { useState } from 'react';

export default function App() {
  const [category, setCategory] = useState('all');

  return (
    <label htmlFor="category">
      Categorie
      <select
        id="category"
        value={category}
        onChange={(event) => setCategory(event.currentTarget.value)}
      >
        <option value="all">Alle categorieën</option>
        <option value="Workshop">Workshop</option>
        <option value="Sport">Sport</option>
      </select>
    </label>
  );
}
```

`category` is een string. We gebruiken `'all'` als afgesproken waarde voor **geen categoriefilter**. Er wordt geen speciale React-functionaliteit aan dat woord gekoppeld: onze eigen filtercode moet controleren of `category === 'all'`.

### 4.6 Verschillende filters combineren

Met dezelfde `filter()`-aanroep kunnen we drie voorwaarden combineren:

```typescript
const visibleActivities = activities.filter((activity) =>
  activity.title.toLowerCase().includes(query.trim().toLowerCase())
  && (category === 'all' || activity.category === category)
  && (!onlyAvailable || activity.capacity > 0),
);
```

We lezen de voorwaarden als:

- De titel bevat de zoekterm **en**
- we tonen alle categorieën, of de activiteit heeft de gekozen categorie **en**
- we eisen geen vrije plaatsen, of de capaciteit is groter dan nul.

Dit is een **fragment** dat thuishoort in een component waar `activities`, `query`, `category` en `onlyAvailable` bestaan. We combineren de voorwaarden in les 3; het formulierverwerkingsproces met `onSubmit` volgt later.

### Oefening 4 — Doorzoekbare workshoplijst

Maak tijdelijk een `App` met deze gegevens:

```typescript
interface Workshop {
  id: string;
  title: string;
  places: number;
}

const workshops: Workshop[] = [
  { id: 'w1', title: 'Git Essentials', places: 12 },
  { id: 'w2', title: 'React Fundamentals', places: 0 },
  { id: 'w3', title: 'TypeScript Advanced', places: 8 },
  { id: 'w4', title: 'React Native', places: 15 },
];
```

1. Maak een controlled zoekveld voor de titel; zoeken moet hoofdletterongevoelig zijn.
2. Maak een checkbox `Alleen vrije plaatsen`.
3. Combineer beide voorwaarden met `filter()`.
4. Toon de resultaten in een lijst met stabiele keys.
5. Toon `Geen workshops gevonden.` wanneer de gefilterde lijst leeg is.
6. Toon boven de lijst hoeveel workshops zichtbaar zijn.

**Test:** zoek `react`: je vindt twee workshops. Vink daarna `Alleen vrije plaatsen` aan: je vindt nog maar één workshop, namelijk `React Native`.

---

## 5. Props en callbacks: gegevens naar beneden, acties naar boven

### 5.1 Wat gebeurt er wanneer de knop in een child staat?

In les 2 gebruikten we `ActivityCard` om data te tonen. Nu willen we er een favorietenknop aan toevoegen. Maar waar bewaren we de favorieten?

Als elke `ActivityCard` zijn eigen favorietenstate beheert, weet de `Header` niet hoeveel favorieten er zijn. Bovendien verschijnt dezelfde uitgelichte activiteit in twee onderdelen van onze pagina. We willen dat beide weergaven **dezelfde favoriete status** tonen.

Daarom plaatsen we de gedeelde state hoger in de componentstructuur: in `App`.

```text
App  ← beheert favoriteIds
├─ Header  ← krijgt favoriteCount als prop
└─ ActivityList
   └─ ActivityCard  ← krijgt isFavorite en onToggleFavorite
```

De **gegevens** gaan van boven naar beneden via props. De **melding van een actie** gaat naar boven doordat de child een callbackfunctie aanroept die hij via props heeft ontvangen.

### 5.2 Een callback doorgeven

Een klein voorbeeld met een losse `FavoriteButton`:

```tsx
import { useState } from 'react';

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
}

function FavoriteButton({ isFavorite, onToggle }: FavoriteButtonProps) {
  return (
    <button type="button" onClick={onToggle}>
      {isFavorite ? 'Verwijder favoriet' : 'Bewaar als favoriet'}
    </button>
  );
}

export default function App() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <main>
      <p>{isFavorite ? '1 favoriet' : '0 favorieten'}</p>
      <FavoriteButton
        isFavorite={isFavorite}
        onToggle={() => setIsFavorite((previous) => !previous)}
      />
    </main>
  );
}
```

Let op het contract van de child:

```typescript
interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
}
```

`isFavorite` is de **huidige waarde**. `onToggle` is een **functieprop**. De child hoeft niet te weten waar de state precies wordt opgeslagen; hij roept alleen de afgesproken callback aan.

### 5.3 Een callback met een id

Bij meerdere activiteiten moet de parent weten **welke** activiteit aangeklikt werd:

```typescript
interface FavoriteActionProps {
  id: string;
  onToggleFavorite: (id: string) => void;
}
```

De functie `(id: string) => void` ontvangt een string en heeft geen returnwaarde die de aanroeper gebruikt. `void` herken je uit TypeScript Basics.

Binnen de child gebruiken we:

```tsx
<button type="button" onClick={() => onToggleFavorite(id)}>
  Wijzig favoriet
</button>
```

Met `() =>` stellen we het aanroepen uit tot de klik. We sturen een **activiteit-id** door, geen DOM-event. Daardoor is de parent niet afhankelijk van het soort HTML-element dat in de child wordt gebruikt.

### 5.4 State optillen naar de gemeenschappelijke parent

Stel dat twee componenten eenzelfde selectie moeten kennen:

```text
App
├─ CourseList    ← gebruiker kiest een cursus
└─ CourseSummary ← toont de gekozen cursus
```

De selectie hoort in `App` omdat **beide children** ze nodig hebben. Dat noemen we *lifting state up* of **state optillen**.

```tsx
import { useState } from 'react';

interface CourseListProps {
  onSelect: (name: string) => void;
}

function CourseList({ onSelect }: CourseListProps) {
  return (
    <div>
      <button type="button" onClick={() => onSelect('React')}>React</button>
      <button type="button" onClick={() => onSelect('TypeScript')}>TypeScript</button>
    </div>
  );
}

interface CourseSummaryProps {
  selectedName: string | null;
}

function CourseSummary({ selectedName }: CourseSummaryProps) {
  return <p>Geselecteerd: {selectedName ?? 'geen cursus'}</p>;
}

export default function App() {
  const [selectedName, setSelectedName] = useState<string | null>(null);

  return (
    <main>
      <CourseList onSelect={setSelectedName} />
      <CourseSummary selectedName={selectedName} />
    </main>
  );
}
```

`CourseList` en `CourseSummary` kennen elkaar niet rechtstreeks. `App` verbindt ze met state en props.

**Niet alle state moet in `App`.** Als een detail alleen binnen één component wordt gebruikt, mag die state lokaal in dat component blijven. We tillen state alleen op wanneer meerdere componenten dezelfde veranderlijke gegevens nodig hebben.

### Oefening 5 — Selectie delen tussen componenten

Maak drie componenten in één tijdelijk `App.tsx`:

- `TopicPicker`: toont knoppen `React`, `TypeScript` en `Node.js`; ontvangt een callback `onSelect: (topic: string) => void`.
- `TopicSummary`: ontvangt `selectedTopic: string | null` en toont de geselecteerde naam of `Nog niets gekozen`.
- `App`: bewaart de selectie in state en verbindt beide children.

Voeg in `App` een knop `Wis selectie` toe. De geselecteerde tekst moet in `TopicSummary` verdwijnen zonder dat `TopicPicker` daar iets van hoeft te weten.

Schrijf in woorden de volledige gegevensstroom uit wanneer iemand op `TypeScript` klikt.

---

## 6. Afgeleide gegevens en de basisregels van hooks

### 6.1 Welke gegevens moeten echt state zijn?

Het is verleidelijk om **alles** in een aparte `useState` te stoppen:

```tsx
const [query, setQuery] = useState('');
const [visibleActivities, setVisibleActivities] = useState<Activity[]>([]);
const [resultCount, setResultCount] = useState(0);
```

Maar wanneer `visibleActivities` en `resultCount` volledig volgen uit `activities` en `query`, slaan we informatie dubbel op. Dan zouden we bij iedere wijziging meerdere setters correct moeten bijwerken, terwijl ze gemakkelijk uit elkaar kunnen lopen.

Beter:

```tsx
const [query, setQuery] = useState('');
const normalizedQuery = query.trim().toLowerCase();

const visibleActivities = activities.filter((activity) =>
  activity.title.toLowerCase().includes(normalizedQuery),
);

const resultCount = visibleActivities.length;
```

Dit noemen we **afgeleide gegevens**. We berekenen ze bij een render op basis van bestaande gegevens en state. Voor onze kleine activiteitenlijst zijn extra hooks zoals `useEffect` of `useMemo` niet nodig.

### 6.2 Wat is in Campus Events state en wat niet?

| Gegeven | State? | Waarom? |
| --- | --- | --- |
| `query` | Ja | Verandert wanneer de gebruiker typt. |
| `category` | Ja | Verandert bij het kiezen van een categorie. |
| `onlyAvailable` | Ja | Volgt de checkbox. |
| `favoriteIds` | Ja | Verandert bij een klik op een favorietenknop. |
| `selectedId` | Ja | Verandert bij selectie of wissen. |
| `activities` uit `data/activities.ts` | Nee, voorlopig niet | Dit zijn vandaag vaste oefengegevens. |
| `visibleActivities` | Nee | Kan uit data en filters worden berekend. |
| `favoriteCount` | Nee | Is `favoriteIds.length`. |
| `selectedActivity` | Nee | Kan met `find()` op basis van `selectedId` worden opgezocht. |
| `isFavorite` voor een kaart | Nee | Kan met `favoriteIds.includes(id)` worden bepaald. |

In les 4 komt er state voor de activiteitenlijst wanneer we lokaal activiteiten toevoegen en wijzigen. Vandaag veranderen we de activiteiten zelf nog niet.

### 6.3 De basisregels van hooks

React-hooks hebben vaste gebruiksregels. Voor `useState` onthouden we vooral:

- Roep hooks **bovenaan** in een functionele React-component of in een eigen custom hook aan.
- Roep ze niet aan in een `if`, een lus, een klikhandler of een geneste functie.
- Houd de volgorde van de hook-aanroepen gelijk bij elke render van die component.

Dit is fout:

```tsx
// Fout voorbeeld: geen useState in een voorwaarde.
// if (showCounter) {
//   const [count, setCount] = useState(0);
// }
```

Dit is wel correct:

```tsx
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [showCounter, setShowCounter] = useState(true);

  return (
    <main>
      <button type="button" onClick={() => setShowCounter((value) => !value)}>
        Toon/verberg teller
      </button>
      {showCounter && <p>Aantal: {count}</p>}
    </main>
  );
}
```

De hooks worden **altijd** aangeroepen; alleen de JSX die we tonen verandert.

### 6.4 Fouten onderzoeken

Wanneer iets niet werkt, controleer dan gericht:

1. **Klikhandler:** staat er `onClick={handleClick}` of een correcte arrowfunctie? Wordt de handler misschien direct aangeroepen?
2. **State-update:** gebruik je de setter in plaats van een gewone variabele of directe mutatie?
3. **Controlled input:** staat bij `value` of `checked` ook een bijbehorende `onChange`?
4. **Props:** is de callback via de hele componentstructuur doorgegeven?
5. **Afgeleide gegevens:** toon je de nieuwe gefilterde lijst, of per ongeluk de oorspronkelijke array?
6. **TypeScript:** komt het type van de callback overeen met de gegevens die de child doorgeeft?
7. **Hookregels:** staat een `useState` in een voorwaarde of onder een vroege `return`?

Gebruik de browserconsole, de terminal en `npm run check`. Een lege lijst door een filter is niet automatisch een programmeerfout; controleer ook de zoekterm en de actieve filterwaarden.

### Oefening 6 — Zoek de fouten

Beschouw dit onvolledige fragment. Het is **opzettelijk fout**; probeer het niet ongewijzigd als werkende `App` te gebruiken.

```tsx
import { useState } from 'react';

export default function App() {
  const [query, setQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  function addFavorite(): void {
    favorites.push('a1');
    setFavorites(favorites);
  }

  const activities = ['React', 'TypeScript'];
  const visible = activities.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <main>
      <input value={query} />
      <button type="button" onClick={addFavorite()}>Bewaar</button>
      <p>Favorieten: {favorites.length}</p>
      <ul>
        {activities.map((name) => <li key={name}>{name}</li>)}
      </ul>
    </main>
  );
}
```

1. Zoek minstens **vier** problemen in de code.
2. Herstel het invoerveld en de favorietenknop.
3. Toon de gefilterde array `visible` in plaats van altijd de oorspronkelijke `activities`.
4. Zorg dat `'a1'` niet meerdere keren in de favorietenlijst terechtkomt.
5. Leg uit waarom `visible` geen aparte state nodig heeft.

---

## 7. Geïntegreerde opdracht — Campus Events, versie 3

We bouwen voort op de volledige eindversie van **les 2**, niet op de losse oefeningen. De bestaande `Activity`-interface en de vier activiteiten blijven dezelfde. De kaart toont nog steeds de titel, categorie, beschrijving, locatie en beschikbaarheid; nu komen daar interacties bij.

### 7.1 Wat moet de gebruiker kunnen?

**Zoeken:** de gebruiker typt een deel van een titel en ziet onmiddellijk alleen de passende activiteiten. Zoeken is niet hoofdlettergevoelig. Een lege zoekterm toont opnieuw alle activiteiten die aan de overige filters voldoen.

**Filteren op categorie:** een keuzelijst bevat `Alle categorieën`, `Workshop`, `Sport`, `Lezing` en `Studie`. De geselecteerde categorie bepaalt welke activiteiten in het overzicht zichtbaar zijn.

**Alleen beschikbare activiteiten:** een checkbox verbergt activiteiten met `capacity === 0` uit het **overzicht**.

**Favorieten:** iedere activiteit heeft een knop om haar als favoriet te bewaren of te verwijderen. De header toont het aantal unieke favoriete activiteiten. Dezelfde activiteit kan ook in de uitgelichte sectie staan; beide knoppen moeten steeds dezelfde status tonen.

**Selectie:** iedere kaart heeft een knop `Selecteer`. Onder het overzicht verschijnt de naam en de locatie van de gekozen activiteit. Er is ook een knop `Wis selectie`. Als niets geselecteerd is, verschijnt een duidelijke melding.

**Resultaten:** boven de lijst staat bijvoorbeeld `2 van 4 activiteiten zichtbaar`. Bij nul resultaten toont de lijst de melding `Geen activiteiten gevonden.`.

### 7.2 Zo ziet de interface er inhoudelijk uit

```text
┌─────────────────────────────────────────────────────────────┐
│ Campus Events            Activiteiten | Info   Favorieten: 1│
├─────────────────────────────────────────────────────────────┤
│ ONTDEK DE CAMPUS                                            │
│ Maak meer mee tijdens je studentenleven                     │
│                                                             │
│ Uitgelichte activiteit                                      │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ UITGELICHT — Workshop Git & GitHub                      │ │
│ │ [Verwijder favoriet] [Selecteer]                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Alle activiteiten                                           │
│ [Zoek activiteit: React               ] [Categorie: Alle  ] │
│ [ ] Alleen activiteiten met vrije plaatsen                  │
│ 4 van 4 activiteiten zichtbaar                              │
│ ┌────────────────────────┐ ┌────────────────────────────┐  │
│ │ Workshop Git & GitHub  │ │ Sportavond                 │  │
│ │ [Favoriet] [Selecteer] │ │ [Favoriet] [Selecteer]     │  │
│ └────────────────────────┘ └────────────────────────────┘  │
│ ┌────────────────────────┐ ┌────────────────────────────┐  │
│ │ Gastlezing AI          │ │ Studieatelier              │  │
│ │ [Favoriet] [Selecteer] │ │ [Favoriet] [Selecteer]     │  │
│ └────────────────────────┘ └────────────────────────────┘  │
│                                                             │
│ Geselecteerde activiteit                                    │
│ Je hebt nog geen activiteit geselecteerd.                   │
│                                                             │
│ Over Campus Events                                          │
└─────────────────────────────────────────────────────────────┘
```

Dit is een **inhoudelijke schets**, geen afbeelding van de exacte CSS. De filtervelden staan boven de volledige activiteitenlijst. De uitgelichte kaart staat apart en wordt **niet** door de lijstfilters verborgen; dat is voor deze versie een bewuste keuze.

### 7.3 Bestanden die we gebruiken

```text
src/
├── components/
│   ├── Header.tsx          ← toont nu het aantal favorieten
│   ├── Hero.tsx            ← ongewijzigd
│   ├── ActivityCard.tsx    ← favorieten- en selectieknop
│   ├── ActivityList.tsx    ← geeft callbackprops door aan kaarten
│   ├── SearchFilters.tsx   ← nieuw: zoekveld, select en checkbox
│   ├── Section.tsx         ← ongewijzigd
│   └── Footer.tsx          ← ongewijzigd
├── data/
│   └── activities.ts       ← dezelfde vier activiteiten
├── types.ts                ← dezelfde Activity-interface
├── App.tsx                 ← gedeelde state en filterlogica
├── index.css               ← bestaande stijl + nieuwe stijlen
└── main.tsx                ← ongewijzigd
```

Verander `src/types.ts` en `src/data/activities.ts` niet onnodig. In deze les krijgt het gegevensmodel nog geen extra velden. De volledige eindoplossing achteraan bevat ook de ongewijzigde bestanden, zodat je precies weet welke code bij versie 3 hoort.

### 7.4 Stap 1 — Maak de filters apart

Maak `src/components/SearchFilters.tsx`. Deze component ontvangt alle actuele waarden als props; hij maakt zelf **geen aparte zoekstate**. Gebruik dit contract:

```typescript
interface SearchFiltersProps {
  query: string;
  category: string;
  onlyAvailable: boolean;
  onQueryChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onAvailableChange: (value: boolean) => void;
}
```

De component bevat een gelabeld zoekveld, een gelabelde `<select>` en een checkbox. Gebruik de juiste controlled props: `value` voor tekst en select, `checked` voor de checkbox. Geef aan de callbacks **de nieuwe waarde** door, niet het volledige eventobject.

### 7.5 Stap 2 — Bewaar filters en favorieten in `App`

Voeg in `App.tsx` bovenaan `import { useState } from 'react';` toe. Begin met deze vijf states:

```tsx
const [query, setQuery] = useState('');
const [category, setCategory] = useState('all');
const [onlyAvailable, setOnlyAvailable] = useState(false);
const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
const [selectedId, setSelectedId] = useState<string | null>(null);
```

De eerste drie sturen de filters aan. `favoriteIds` bewaart unieke ids, niet kopieën van de volledige activiteiten. `selectedId` is de id van één activiteit of `null` wanneer er geen selectie bestaat.

### 7.6 Stap 3 — Bereken wat zichtbaar is

Maak binnen `App`:

- `normalizedQuery` met `trim().toLowerCase()`;
- `visibleActivities` met één `filter()` die zoekterm, categorie en beschikbaarheid combineert;
- `favoriteCount` uit de lengte van de favorietenarray;
- `featuredActivity` via de bestaande `find()` op `featured === true`;
- `selectedActivity` via `find()` op `selectedId`.

**Geen van deze vijf afgeleide waarden krijgt een eigen `useState`.** De activiteitdata blijven uit `activities.ts` komen.

### 7.7 Stap 4 — Maak één functie voor favorieten

Schrijf een functie `toggleFavorite(id: string): void` in `App`. Gebruik een functionele update op `favoriteIds`, met `includes()`, `filter()` en spread. Aan- en uitzetten gebeurt met dezelfde functie.

Vergeet niet: een favoriet kan in twee kaartweergaven staan. Daarom bewaren we de favorieten niet in de afzonderlijke kaart.

### 7.8 Stap 5 — Geef de functies door aan de kaarten

Breid `ActivityCard` uit met:

```typescript
interface ActivityCardProps {
  activity: Activity;
  featured?: boolean;
  isFavorite: boolean;
  isSelected: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (id: string) => void;
}
```

Je behoudt alle informatie uit les 2 en voegt twee knoppen toe. Gebruik `onClick={() => onToggleFavorite(activity.id)}` en `onClick={() => onSelect(activity.id)}`. Toon knopteksten die passen bij `isFavorite` en `isSelected`. Met `aria-pressed` geef je aan of zo'n aan/uit-knop momenteel actief is.

Breid `ActivityList` vervolgens uit zodat hij de favorieten, selectie en callbacks ontvangt en aan de juiste kaarten doorgeeft. Gebruik `favoriteIds.includes(activity.id)` om `isFavorite` te bepalen en `selectedId === activity.id` voor `isSelected`.

**Controle:** selecteer een activiteit in de lijst en kijk of de status ook bijgewerkt wordt wanneer je dezelfde activiteit in de uitgelichte sectie ziet.

### 7.9 Stap 6 — Toon de status buiten de kaarten

- `Header` krijgt een verplichte prop `favoriteCount: number` en toont `Favorieten: N`.
- `App` geeft de waarden en setters door aan `SearchFilters`.
- `App` geeft `visibleActivities`, favorieten en callbacks aan `ActivityList`.
- Onder het overzicht komt een nieuwe `Section` met titel `Geselecteerde activiteit`.
- Bij een ontbrekende selectie toon je een melding; anders toon je titel en locatie en een knop om de selectie te wissen.

Het is belangrijk dat de favorietenteller niet verandert door de zoekfilters: een verborgen activiteit kan nog steeds favoriet zijn. De selectie blijft eveneens bestaan als de geselecteerde activiteit tijdelijk niet in de gefilterde lijst voorkomt.

### 7.10 CSS aanvullen

Behoud de bestaande CSS van les 2. Voeg stijlen toe voor `.favorite-count`, `.filters`, `.filter-field`, `.checkbox-field`, `.card-actions`, `.result-count` en `.selection-detail`.

Een eenvoudige basis voor een filter is bijvoorbeeld:

```css
.filters {
  display: grid;
  gap: 1rem;
  padding: 1rem;
  background: white;
  border: 1px solid #d5dfea;
  border-radius: 12px;
}

.card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
```

De **volledige CSS**, inclusief responsieve regels en duidelijke focusstijlen, staat bij de eindoplossing. Vandaag blijft de nadruk op React; je hoeft geen nieuw design te bedenken.

### 7.11 Handmatig testen

Controleer minstens deze situaties:

| Actie | Verwacht resultaat |
| --- | --- |
| Startpagina openen | Vier activiteiten in het overzicht; favorieten: `0`. |
| Zoek `sport` | Alleen `Sportavond` zichtbaar. |
| Wis de zoekterm | De passende activiteiten komen terug. |
| Selecteer categorie `Lezing` | Alleen `Gastlezing AI` zichtbaar. |
| Vink `Alleen activiteiten met vrije plaatsen` aan | `Gastlezing AI` verdwijnt; drie activiteiten bij verder lege filters. |
| Filter op `Lezing` én vink beschikbaarheid aan | De lege-toestandmelding verschijnt. |
| Maak `a1` favoriet | Teller wordt `1`; knop in uitgelichte kaart en overzicht verandert. |
| Klik opnieuw op favoriet bij `a1` | Teller wordt `0`; geen dubbele favoriet. |
| Maak `a1` favoriet en filter die uit de lijst | Teller blijft `1`. |
| Selecteer `a2` | Titel en locatie van Sportavond verschijnen in de selectiesectie. |
| Selecteer `a1` en klik `Wis selectie` | Selectiemelding verschijnt en selectieknoppen worden terug normaal. |
| Vernieuw de pagina volledig | De zoek- en favorietenstate beginnen opnieuw bij de beginwaarden. |

**Waarom verdwijnen favorieten bij herladen?** Vandaag staan ze in React-state. Die leeft zolang de huidige app wordt gebruikt. Blijvende opslag via een API behandelen we in latere lessen.

### 7.12 Optionele verdieping

Wanneer de verplichte opdracht werkt, kun je één of meer uitbreidingen maken:

1. Voeg een knop `Wis filters` toe. Die zet `query` naar `''`, `category` naar `'all'` en `onlyAvailable` naar `false`, maar behoudt de favorieten.
2. Voeg een checkbox `Alleen favorieten` toe die de lijst verder filtert. Bewaar alleen de waarde van de checkbox als nieuwe state; de gefilterde lijst blijft afgeleid.
3. Laat een geselecteerde activiteit in de lijst extra opvallen via een CSS-klasse, zonder nieuwe state te maken.

Gebruik geen `useEffect` of externe statebibliotheek voor deze uitbreidingen.

---

## 8. Projectstart, zelfcontrole en thuiswerk

### 8.1 Eerste stap van je eigen eindproject

Vanaf deze les begin je ook aan je eigen individuele project. Je hoeft vandaag nog geen grote app te maken, maar kiest **een haalbaar thema** waarin je later een overzicht, formulier, detailpagina en API-CRUD kunt bouwen.

Schrijf een kort projectvoorstel met:

1. **Thema en hoofdgebruiker.** Voor wie is de app bedoeld? Bijvoorbeeld een student die boeken bijhoudt.
2. **Eén hoofdentiteit.** Bijvoorbeeld `Book`, `Recipe`, `Material` of `Task`. Welke 4 à 6 eigenschappen zijn voor die entiteit nodig? Denk aan een `id`, titel, categorie, beschrijving of status.
3. **Drie kernacties.** Bijvoorbeeld items zoeken, een item toevoegen en een item bewerken/verwijderen. Kies acties die later met de behandelde leerstof te realiseren zijn.
4. **Eerste componenten.** Schets bijvoorbeeld `Header`, `ItemCard`, `ItemList` en `SearchFilters`.
5. **Eerste interactie.** Kies een kleine klikactie, teller, selectie of zoekfilter die je met de kennis van deze les kunt bouwen.

**Voorbeeld van een goede, kleine afbakening:** een boekenlijst waarin je boeken kunt zoeken, favorieten markeren en later toevoegen, bewerken en verwijderen. Een volledig sociaal netwerk, authenticatiesysteem of reservatiesysteem is buiten de omvang van dit vakonderdeel.

Werk pas verder aan veel extra functionaliteit nadat de afbakening is afgestemd.

### 8.2 Controleer je begrip

1. Wat is het verschil tussen een eventhandler **doorgeven** en **uitvoeren**?
2. Waarom verandert een gewone `let count = 0` de React-interface niet betrouwbaar?
3. Welke twee waarden krijg je terug van `useState(0)`?
4. Wat bedoelen we met een state-**momentopname**?
5. Wanneer gebruik je de functionele vorm `setCount(previous => previous + 1)`?
6. Waarom gebruiken we voor array-state een nieuwe array in plaats van `push()` op de bestaande array?
7. Wat is het verschil tussen `[...previous, id]`, `previous.filter(...)` en `previous.map(...)`?
8. Waarom schrijven we `useState<string[]>([])` bij een lege array?
9. Waarom gebruiken we `useState<string | null>(null)` bij een optionele selectie?
10. Wat betekent *controlled input*? Welke props horen bij een tekstveld en bij een checkbox?
11. Welke waarde lees je bij een checkbox uit `event.currentTarget`?
12. Hoe kan `ActivityCard` een actie melden aan `App` zonder zelf de favorietenstate te beheren?
13. Waarom staat de favorietenstate in `App` en niet in één `ActivityCard`?
14. Waarom hebben `visibleActivities`, `favoriteCount` en `selectedActivity` geen aparte state nodig?
15. Wat gebeurt er als een gebruiker een favoriet maakt en daarna een filter activeert?
16. Welke hookregel schend je wanneer je `useState` in een `if` zet?
17. Waarom is het belangrijk dat `featuredActivity` en `selectedActivity` ook `undefined` kunnen zijn?

### 8.3 Thuiswerk

Werk **Campus Events, versie 3** af en test alle verplichte situaties uit § 7.11. Sla de code op in je eigen repository. Gebruik geen oplossingen van een latere les om ontbrekende state te verbergen.

Maak vervolgens een statische componentstructuur voor je **eigen project** en bouw daarin minstens **één eenvoudige interactie** met `useState`, zoals een selectie, favorietenknop of zoekfilter. Bewaar je korte projectvoorstel zodat de omvang kan worden afgestemd.

Controleer je werk:

```bash
npm run check
npm run build
```

Commit je veranderingen als je met Git werkt:

```bash
git add .
git commit -m "Add events state filters and favorites to Campus Events"
```

**Vooruitblik:** in les 4 gebruiken we dezelfde state- en callbackpatronen om gegevens met formulieren toe te voegen en te bewerken. Daar behandelen we ook het indienen van formulieren en validatie.

---

# Oplossingen

Probeer de oefeningen eerst zelf. De onderstaande oplossingen zijn één correcte aanpak. **Oefeningen 1–6 zijn losse opdrachten**: hun `App.tsx`-voorbeelden zijn niet bedoeld om allemaal samen in één bestand te plakken. Bij oefening 7 vind je de volledige Campus Events-eindversie per bestand.

## Oplossing 1 — Klikacties herkennen

### `src/App.tsx`

```tsx
export default function App() {
  function showGreeting(): void {
    console.log('Hallo student!');
  }

  function showActivity(title: string): void {
    console.log(title);
  }

  return (
    <main>
      <h1>Mijn klikexperiment</h1>
      <button type="button" onClick={showGreeting}>
        Toon begroeting
      </button>
      <button type="button" onClick={() => showActivity('Workshop React')}>
        Toon activiteit
      </button>
    </main>
  );
}
```

De eerste knop geeft een bestaande functie door; de tweede maakt een functie die bij de klik `showActivity('Workshop React')` aanroept. Met `onClick={showActivity('Workshop React')}` zou de functie al tijdens de render uitgevoerd worden en levert de uitdrukking bovendien `void` op, niet de verwachte handler.

## Oplossing 2 — Teller en toon/verberg

### `src/App.tsx`

```tsx
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  function increaseThreeTimes(): void {
    setCount((previous) => previous + 1);
    setCount((previous) => previous + 1);
    setCount((previous) => previous + 1);
  }

  return (
    <main>
      <h1>Teller en uitleg</h1>
      <p>Aantal: {count}</p>
      <button type="button" onClick={() => setCount((previous) => previous + 1)}>
        +1
      </button>
      <button type="button" onClick={() => setCount((previous) => previous - 1)}>
        -1
      </button>
      <button type="button" onClick={increaseThreeTimes}>
        +3
      </button>
      <button type="button" onClick={() => setCount(0)}>
        Reset
      </button>

      <hr />

      <button
        type="button"
        onClick={() => setIsVisible((previous) => !previous)}
      >
        {isVisible ? 'Verberg uitleg' : 'Toon uitleg'}
      </button>
      {isVisible && <p>Vandaag oefenen we met React-state.</p>}
    </main>
  );
}
```

`count` en `isVisible` zijn twee verschillende states. Een wijziging in `isVisible` vraagt een nieuwe render aan, maar overschrijft de waarde van `count` niet. `+3` gebruikt drie functionele updates; één keer `setCount(previous => previous + 3)` zou ook correct zijn.

## Oplossing 3 — Favorietenlijst

### `src/App.tsx`

```tsx
import { useState } from 'react';

const lessons = [
  { id: 'l1', title: 'React' },
  { id: 'l2', title: 'TypeScript' },
  { id: 'l3', title: 'Node.js' },
];

export default function App() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  function toggleFavorite(id: string): void {
    setFavoriteIds((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id],
    );
  }

  return (
    <main>
      <h1>Favoriete lessen</h1>
      <p>Favorieten: {favoriteIds.length}</p>
      <ul>
        {lessons.map((lesson) => {
          const isFavorite = favoriteIds.includes(lesson.id);

          return (
            <li key={lesson.id}>
              <span>{lesson.title} </span>
              <button
                type="button"
                aria-pressed={isFavorite}
                onClick={() => toggleFavorite(lesson.id)}
              >
                {isFavorite ? 'Verwijder favoriet' : 'Bewaar'}
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => setFavoriteIds([])}>
        Wis favorieten
      </button>
    </main>
  );
}
```

We bewaren alleen ids. `includes()` bepaalt de knoptekst. De functionele update gebruikt de actuele vorige lijst om dubbele ids te voorkomen. Bij `setFavoriteIds([])` ontstaat een nieuwe, lege array. Met `favoriteIds.length = 0` zou je de bestaande state-array rechtstreeks muteren, zonder React een correcte nieuwe waarde aan te bieden.

## Oplossing 4 — Doorzoekbare workshoplijst

### `src/App.tsx`

```tsx
import { useState } from 'react';

interface Workshop {
  id: string;
  title: string;
  places: number;
}

const workshops: Workshop[] = [
  { id: 'w1', title: 'Git Essentials', places: 12 },
  { id: 'w2', title: 'React Fundamentals', places: 0 },
  { id: 'w3', title: 'TypeScript Advanced', places: 8 },
  { id: 'w4', title: 'React Native', places: 15 },
];

export default function App() {
  const [query, setQuery] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleWorkshops = workshops.filter((workshop) =>
    workshop.title.toLowerCase().includes(normalizedQuery)
    && (!onlyAvailable || workshop.places > 0),
  );

  return (
    <main>
      <h1>Workshops</h1>
      <label htmlFor="workshop-query">Zoek workshop</label>
      <input
        id="workshop-query"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={(event) => setOnlyAvailable(event.currentTarget.checked)}
        />
        Alleen vrije plaatsen
      </label>
      <p>{visibleWorkshops.length} workshops gevonden</p>
      {visibleWorkshops.length === 0 ? (
        <p role="status">Geen workshops gevonden.</p>
      ) : (
        <ul>
          {visibleWorkshops.map((workshop) => (
            <li key={workshop.id}>
              {workshop.title} — {workshop.places === 0
                ? 'Volzet'
                : `${workshop.places} plaatsen vrij`}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
```

De lijst `visibleWorkshops` volgt uit de twee states. Met zoekterm `react` krijgen we twee workshops; met de checkbox aangevinkt valt de volzette workshop weg en blijft alleen `React Native` over. Zonder extra `setVisibleWorkshops` blijft deze logica overzichtelijk.

## Oplossing 5 — Selectie delen tussen componenten

### `src/App.tsx`

```tsx
import { useState } from 'react';

interface TopicPickerProps {
  onSelect: (topic: string) => void;
}

function TopicPicker({ onSelect }: TopicPickerProps) {
  return (
    <div>
      <button type="button" onClick={() => onSelect('React')}>React</button>
      <button type="button" onClick={() => onSelect('TypeScript')}>TypeScript</button>
      <button type="button" onClick={() => onSelect('Node.js')}>Node.js</button>
    </div>
  );
}

interface TopicSummaryProps {
  selectedTopic: string | null;
}

function TopicSummary({ selectedTopic }: TopicSummaryProps) {
  return (
    <p>{selectedTopic === null ? 'Nog niets gekozen' : `Gekozen: ${selectedTopic}`}</p>
  );
}

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  return (
    <main>
      <h1>Kies een onderwerp</h1>
      <TopicPicker onSelect={setSelectedTopic} />
      <TopicSummary selectedTopic={selectedTopic} />
      <button type="button" onClick={() => setSelectedTopic(null)}>
        Wis selectie
      </button>
    </main>
  );
}
```

**Gegevensstroom bij een klik op TypeScript:** `TopicPicker` roept `onSelect('TypeScript')` aan. Die prop verwijst naar de functie `setSelectedTopic` uit `App`. React bewaart de nieuwe selectie en rendert de betrokken componenten opnieuw. `App` geeft `selectedTopic='TypeScript'` aan `TopicSummary`, dat de nieuwe tekst toont. De children hoeven elkaar niet rechtstreeks aan te spreken.

## Oplossing 6 — Zoek de fouten

### `src/App.tsx`

```tsx
import { useState } from 'react';

const activities = ['React', 'TypeScript'];

export default function App() {
  const [query, setQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  function toggleFavorite(): void {
    setFavorites((previous) =>
      previous.includes('a1')
        ? previous.filter((id) => id !== 'a1')
        : [...previous, 'a1'],
    );
  }

  const visible = activities.filter((name) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <main>
      <label htmlFor="query">Zoek activiteit</label>
      <input
        id="query"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
      />
      <button type="button" onClick={toggleFavorite}>
        {favorites.includes('a1') ? 'Verwijder favoriet' : 'Bewaar'}
      </button>
      <p>Favorieten: {favorites.length}</p>
      {visible.length === 0 ? (
        <p>Geen activiteiten gevonden.</p>
      ) : (
        <ul>
          {visible.map((name) => <li key={name}>{name}</li>)}
        </ul>
      )}
    </main>
  );
}
```

Hier zijn de fouten hersteld:

1. Een input met `value={query}` krijgt nu ook een `onChange` die `setQuery` aanroept.
2. De knop gebruikt `onClick={toggleFavorite}`: we geven de functie door in plaats van haar tijdens rendering uit te voeren.
3. De bestaande favorietenarray wordt niet meer met `push()` gemuteerd; we maken een nieuwe array met spread of `filter()`.
4. De UI rendert `visible` in plaats van de oorspronkelijke, ongefilterde `activities`.
5. Met `includes('a1')` komt dezelfde id nooit tweemaal in de lijst; een volgende klik verwijdert die id weer.
6. `visible` is afgeleid uit `activities` en `query` en hoeft daarom geen eigen state of setter te hebben.

**Opmerking:** het voorbeeld bewaart één fictieve favoriet `'a1'`, terwijl de zichtbare namen gewone strings zijn. Dat is voldoende om de fouten te onderzoeken; in Campus Events werken alle favorieten met echte activiteit-ids uit `activities.ts`.

## Oplossing 7 — Campus Events, versie 3

Dit is een **volledige werkende eindoplossing per bestand**. Je kunt haar gebruiken om je eigen code te controleren of als vertrekpunt voor les 4. De basisbestanden uit les 2 blijven herkenbaar. De toevoegingen in les 3 zijn de filters, favorieten, selectie en bijbehorende props en callbacks.

### `src/types.ts`

```typescript
export interface Activity {
  readonly id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  capacity: number;
  featured?: boolean;
}
```

De interface blijft ongewijzigd. Favoriet zijn of geselecteerd zijn is in deze les **UI-state**, geen nieuwe eigenschap van de activiteitdata.

### `src/data/activities.ts`

```typescript
import type { Activity } from '../types';

export const activities: Activity[] = [
  {
    id: 'a1',
    title: 'Workshop Git & GitHub',
    category: 'Workshop',
    description: 'Leer samenwerken en versies beheren.',
    location: 'Campus Kortrijk — Lokaal B204',
    capacity: 25,
    featured: true,
  },
  {
    id: 'a2',
    title: 'Sportavond',
    category: 'Sport',
    description: 'Een sportieve avond met andere studenten.',
    location: 'Sporthal campus',
    capacity: 40,
  },
  {
    id: 'a3',
    title: 'Gastlezing AI',
    category: 'Lezing',
    description: 'Ontdek hoe AI toepassingen verandert.',
    location: 'Aula 1',
    capacity: 0,
  },
  {
    id: 'a4',
    title: 'Studieatelier',
    category: 'Studie',
    description: 'Werk samen en bereid je voor op de examens.',
    location: 'Bibliotheek campus',
    capacity: 15,
  },
];
```

De lijst bevat dezelfde vier activiteiten als les 2. De filters bewerken deze oorspronkelijke lijst niet.

### `src/components/Header.tsx`

```tsx
interface HeaderProps {
  favoriteCount: number;
}

export default function Header({ favoriteCount }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <h1 className="brand">Campus Events</h1>
        <nav className="site-nav" aria-label="Hoofdnavigatie">
          <a href="#activiteiten">Activiteiten</a>
          <a href="#info">Info</a>
        </nav>
        <p className="favorite-count">Favorieten: {favoriteCount}</p>
      </div>
    </header>
  );
}
```

`Header` krijgt alleen het aantal favorieten. De teller heeft geen eigen state; `App` berekent het aantal en geeft het door.

### `src/components/Hero.tsx`

```tsx
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <p className="eyebrow">Ontdek de campus</p>
      <h2 id="hero-title">Maak meer mee tijdens je studentenleven</h2>
      <p>Workshops, sport en ontmoetingen op één plaats.</p>
    </section>
  );
}
```

Dit component verandert niet. De introductietekst is onafhankelijk van de nieuwe interacties.

### `src/components/SearchFilters.tsx`

```tsx
interface SearchFiltersProps {
  query: string;
  category: string;
  onlyAvailable: boolean;
  onQueryChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onAvailableChange: (value: boolean) => void;
}

export default function SearchFilters({
  query,
  category,
  onlyAvailable,
  onQueryChange,
  onCategoryChange,
  onAvailableChange,
}: SearchFiltersProps) {
  return (
    <div className="filters">
      <div className="filter-field">
        <label htmlFor="activity-search">Zoek activiteit</label>
        <input
          id="activity-search"
          type="search"
          value={query}
          placeholder="Zoek op titel..."
          onChange={(event) => onQueryChange(event.currentTarget.value)}
        />
      </div>
      <div className="filter-field">
        <label htmlFor="activity-category">Categorie</label>
        <select
          id="activity-category"
          value={category}
          onChange={(event) => onCategoryChange(event.currentTarget.value)}
        >
          <option value="all">Alle categorieën</option>
          <option value="Workshop">Workshop</option>
          <option value="Sport">Sport</option>
          <option value="Lezing">Lezing</option>
          <option value="Studie">Studie</option>
        </select>
      </div>
      <label className="checkbox-field">
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={(event) => onAvailableChange(event.currentTarget.checked)}
        />
        Alleen activiteiten met vrije plaatsen
      </label>
    </div>
  );
}
```

De drie invoervelden zijn controlled. `SearchFilters` krijgt waarden en callbacks van `App`. Dankzij de getypeerde callbacks geeft het component uitsluitend strings of een boolean door.

### `src/components/ActivityCard.tsx`

```tsx
import type { Activity } from '../types';

interface ActivityCardProps {
  activity: Activity;
  featured?: boolean;
  isFavorite: boolean;
  isSelected: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (id: string) => void;
}

export default function ActivityCard({
  activity,
  featured = false,
  isFavorite,
  isSelected,
  onToggleFavorite,
  onSelect,
}: ActivityCardProps) {
  const availability = activity.capacity === 0
    ? 'Volzet'
    : `${activity.capacity} plaatsen vrij`;

  const cardClassName = featured
    ? 'activity-card activity-card--featured'
    : 'activity-card';

  const statusClassName = activity.capacity === 0
    ? 'activity-status activity-status--full'
    : 'activity-status';

  return (
    <article className={cardClassName}>
      {featured && <p className="featured-label">Uitgelicht</p>}
      <p className="category">{activity.category}</p>
      <h3>{activity.title}</h3>
      <p>{activity.description}</p>
      <p className="activity-meta">Locatie: {activity.location}</p>
      <p className={statusClassName}>{availability}</p>
      <div className="card-actions">
        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(activity.id)}
        >
          {isFavorite ? 'Verwijder favoriet' : 'Voeg toe aan favorieten'}
        </button>
        <button
          type="button"
          aria-pressed={isSelected}
          onClick={() => onSelect(activity.id)}
        >
          {isSelected ? 'Geselecteerd' : 'Selecteer'}
        </button>
      </div>
    </article>
  );
}
```

De knoppen gebruiken functies die pas bij een klik worden uitgevoerd. De kaart bewaart geen favorieten- of selectiestate; `isFavorite` en `isSelected` volgen uit de props van de parent.

### `src/components/ActivityList.tsx`

```tsx
import type { Activity } from '../types';
import ActivityCard from './ActivityCard';

interface ActivityListProps {
  activities: readonly Activity[];
  favoriteIds: readonly string[];
  selectedId: string | null;
  onToggleFavorite: (id: string) => void;
  onSelect: (id: string) => void;
}

export default function ActivityList({
  activities,
  favoriteIds,
  selectedId,
  onToggleFavorite,
  onSelect,
}: ActivityListProps) {
  if (activities.length === 0) {
    return <p role="status">Geen activiteiten gevonden.</p>;
  }

  return (
    <div className="activity-grid">
      {activities.map((activity) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          isFavorite={favoriteIds.includes(activity.id)}
          isSelected={selectedId === activity.id}
          onToggleFavorite={onToggleFavorite}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
```

Bij elke activiteit berekenen we op basis van ids of ze favoriet of geselecteerd is. `ActivityList` geeft de callbacks door aan de kaarten en behoudt een nette lege toestand.

### `src/components/Section.tsx`

```tsx
import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section id={id} className="section" aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      {children}
    </section>
  );
}
```

`Section` blijft het wrappercomponent uit les 2. Met `children` is dezelfde sectiestructuur bruikbaar voor filters, kaarten, een selectie en informatie.

### `src/components/Footer.tsx`

```tsx
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>© 2026 Campus Events</p>
      </div>
    </footer>
  );
}
```

Ook dit component blijft ongewijzigd.

### `src/App.tsx`

```tsx
import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ActivityCard from './components/ActivityCard';
import ActivityList from './components/ActivityList';
import SearchFilters from './components/SearchFilters';
import Section from './components/Section';
import Footer from './components/Footer';
import { activities } from './data/activities';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const visibleActivities = activities.filter((activity) =>
    activity.title.toLowerCase().includes(normalizedQuery)
    && (category === 'all' || activity.category === category)
    && (!onlyAvailable || activity.capacity > 0),
  );

  const favoriteCount = favoriteIds.length;
  const featuredActivity = activities.find((activity) => activity.featured === true);
  const selectedActivity = activities.find((activity) => activity.id === selectedId);

  function toggleFavorite(id: string): void {
    setFavoriteIds((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id],
    );
  }

  return (
    <>
      <Header favoriteCount={favoriteCount} />
      <main className="page">
        <Hero />

        <Section id="activiteiten" title="Uitgelichte activiteit">
          {featuredActivity === undefined ? (
            <p>Er is momenteel geen uitgelichte activiteit.</p>
          ) : (
            <ActivityCard
              activity={featuredActivity}
              featured
              isFavorite={favoriteIds.includes(featuredActivity.id)}
              isSelected={selectedId === featuredActivity.id}
              onToggleFavorite={toggleFavorite}
              onSelect={setSelectedId}
            />
          )}
        </Section>

        <Section id="overzicht" title="Alle activiteiten">
          <SearchFilters
            query={query}
            category={category}
            onlyAvailable={onlyAvailable}
            onQueryChange={setQuery}
            onCategoryChange={setCategory}
            onAvailableChange={setOnlyAvailable}
          />
          <p role="status" className="result-count">
            {visibleActivities.length} van {activities.length} activiteiten zichtbaar
          </p>
          <ActivityList
            activities={visibleActivities}
            favoriteIds={favoriteIds}
            selectedId={selectedId}
            onToggleFavorite={toggleFavorite}
            onSelect={setSelectedId}
          />
        </Section>

        <Section id="selectie" title="Geselecteerde activiteit">
          {selectedActivity === undefined ? (
            <p>Je hebt nog geen activiteit geselecteerd.</p>
          ) : (
            <div className="selection-detail">
              <p><strong>{selectedActivity.title}</strong></p>
              <p>Locatie: {selectedActivity.location}</p>
              <button type="button" onClick={() => setSelectedId(null)}>
                Wis selectie
              </button>
            </div>
          )}
        </Section>

        <Section id="info" title="Over Campus Events">
          <p>Ontdek laagdrempelige activiteiten voor studenten.</p>
        </Section>
      </main>
      <Footer />
    </>
  );
}
```

Hier staat de gedeelde state. `visibleActivities`, `favoriteCount`, `featuredActivity` en `selectedActivity` worden berekend tijdens de render, niet afzonderlijk opgeslagen. De callback `toggleFavorite` maakt altijd een nieuwe array.

### `src/main.tsx`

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

`main.tsx` blijft de React-app aan de `root` in `index.html` koppelen. We veranderen hier niets voor de state van Campus Events.

### `src/index.css`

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

.activity-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.activity-card--featured {
  border-color: #235a8d;
  border-width: 2px;
}

.featured-label {
  display: inline-block;
  margin: 0 0 0.5rem;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  background: #dcecf9;
  color: #174a77;
  font-size: 0.75rem;
  font-weight: 700;
}

.activity-status {
  font-weight: 700;
  color: #176044;
}

.activity-status--full {
  color: #9f2929;
}

@media (max-width: 650px) {
  .activity-grid {
    grid-template-columns: 1fr;
  }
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

/* Nieuw in les 3: interactie en filters. */
.favorite-count {
  margin: 0;
  padding: 0.35rem 0.7rem;
  border: 1px solid rgb(255 255 255 / 40%);
  border-radius: 999px;
  white-space: nowrap;
}

.filters {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  padding: 1rem;
  margin-bottom: 1rem;
  border: 1px solid #d5dfea;
  border-radius: 12px;
  background: #fff;
}

.filter-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.filter-field input,
.filter-field select {
  width: 100%;
  padding: 0.65rem;
  border: 1px solid #8b9eb3;
  border-radius: 6px;
  font: inherit;
}

.checkbox-field {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  grid-column: 1 / -1;
}

.card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.card-actions button,
.selection-detail button {
  padding: 0.55rem 0.75rem;
  border: 1px solid #235a8d;
  border-radius: 6px;
  color: #174a77;
  background: #eef6fd;
  cursor: pointer;
  font: inherit;
}

.card-actions button[aria-pressed="true"] {
  background: #235a8d;
  color: #fff;
}

button:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 3px solid #da8a18;
  outline-offset: 2px;
}

.result-count {
  color: #475569;
}

.selection-detail {
  background: #fff;
  border: 1px solid #d5dfea;
  border-radius: 12px;
  padding: 1rem;
}

@media (max-width: 650px) {
  .filters {
    grid-template-columns: 1fr;
  }
}
```

De stylesheet bevat de volledige stijl uit les 2 en aanvullende regels voor de filters, knoppen, favorietenteller en selectie. De laatste mediaquery zorgt ervoor dat filters op smallere schermen onder elkaar staan.

### Eindcontrole van de volledige app

Na de implementatie hoort de componentstructuur er zo uit te zien:

```text
App  ← query, category, onlyAvailable, favoriteIds, selectedId
├─ Header                 ← favoriteCount
├─ Hero
├─ Section: Uitgelichte activiteit
│  └─ ActivityCard        ← isFavorite, isSelected, callbacks
├─ Section: Alle activiteiten
│  ├─ SearchFilters       ← waarden en onChange-callbacks
│  └─ ActivityList        ← visibleActivities en callbacks
│     ├─ ActivityCard
│     ├─ ActivityCard
│     └─ ...
├─ Section: Geselecteerde activiteit
├─ Section: Over Campus Events
└─ Footer
```

Controleer de werking met de testgevallen uit § 7.11 en voer uit:

```bash
npm run check
npm run build
```

**Wat is er veranderd sinds les 2?** De componenten beschrijven nog steeds hoe de interface eruitziet, maar de app heeft nu *geheugen*. De gebruiker kan de interface beïnvloeden. State staat waar meerdere componenten haar nodig hebben; componenten melden acties met callbacks; gefilterde lijsten en tellers zijn afgeleid uit bestaande waarden. Dit vormt de basis voor formulieren en CRUD in de volgende lessen.

---

## Naslag

- [React — Responding to Events](https://react.dev/learn/responding-to-events)
- [React — State: A Component's Memory](https://react.dev/learn/state-a-components-memory)
- [React — State as a Snapshot](https://react.dev/learn/state-as-a-snapshot)
- [React — Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates)
- [React — Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state)
- [React — Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)
- [React — Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
- [React — Input](https://react.dev/reference/react-dom/components/input)
- [React — You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [React — Using TypeScript](https://react.dev/learn/typescript)

De uitleg, oefeningen en oplossingen in deze cursus vormen de leerstof voor **React — Les 3**. Gebruik de officiële documentatie als aanvullende naslag.
