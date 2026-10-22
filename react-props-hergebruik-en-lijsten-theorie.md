# React — Les 2: Props, hergebruik en lijsten

## Wat leer je in deze les?

In les 1 maakten we een statische pagina voor **Campus Events**. We verdeelden de interface in componenten zoals `Header`, `Hero`, `ActivityCard` en `Footer`. Er was echter nog een beperking: de gegevens stonden vast in de componenten. Drie keer `<ActivityCard />` tonen betekende drie keer dezelfde activiteit.

Vandaag lossen we dat probleem op. We maken componenten die **gegevens ontvangen**, tonen **meerdere activiteiten vanuit een array** en bouwen onderdelen die we met verschillende inhoud kunnen hergebruiken.

Na deze les kun je:

1. Uitleggen wat **props** zijn en hoe gegevens van een parent naar een child gaan.
2. Verplichte en optionele props typeren met TypeScript.
3. Objecten doorgeven aan componenten en props uitlezen met destructuring.
4. Eén component hergebruiken voor verschillende gegevens, zonder JSX te kopiëren.
5. Met `map()` JSX maken op basis van een array en een stabiele `key` kiezen.
6. Met een voorwaarde bepalen welke inhoud zichtbaar wordt, ook bij een lege lijst.
7. Een wrappercomponent maken met de speciale prop `children`.
8. Herkennen waarom je props niet rechtstreeks mag wijzigen.
9. Campus Events ombouwen tot een overzicht van activiteiten uit een lokaal gegevensbestand.

**Voorkennis:** les 1 (JSX, componenten, import/export en CSS), JavaScript-arrays en `map`, objecten, destructuring, `if`, de ternaryoperator en TypeScript-interfaces.

**Wat doen we nog niet?** Klikhandlers, `useState`, `useEffect`, formulieren, routing en API-aanvragen. De gegevens staan nog in onze code. In les 3 maken we de pagina interactief.

**Startpunt:** gebruik je werkende **Campus Events, versie 1** uit les 1. Heb je die nog niet af, gebruik dan de volledige eindoplossing van les 1 als uitgangspunt. Start het project met `npm run dev`. De bestaande `src/index.css` blijft behouden; in deze les voegen we er enkele stijlen aan toe.

---

## 1. Waarom hebben we props nodig?

### 1.1 De beperking van een component zonder props

Onze `ActivityCard` uit les 1 bevatte de gegevens binnen de functie:

```tsx
export default function ActivityCard() {
  const activity = {
    title: 'Workshop Git & GitHub',
    category: 'Workshop',
    description: 'Leer samenwerken en versies beheren.',
    location: 'Campus Kortrijk — Lokaal B204',
    capacity: 25,
  };

  return (
    <article className="activity-card">
      <p className="category">{activity.category}</p>
      <h3>{activity.title}</h3>
      <p>{activity.description}</p>
      <p className="activity-meta">Locatie: {activity.location}</p>
      <p className="activity-meta">Plaatsen: {activity.capacity}</p>
    </article>
  );
}
```

Als we dit schrijven:

```tsx
<ActivityCard />
<ActivityCard />
<ActivityCard />
```

krijgen we driemaal de workshop over Git en GitHub. De component heeft immers geen manier om andere gegevens te ontvangen.

Een oplossing zou zijn om `WorkshopCard`, `SportCard` en `LectureCard` te maken. Maar die bevatten bijna dezelfde JSX. Zodra je de opmaak wilt wijzigen, moet je drie bestanden aanpassen. Dat willen we vermijden.

**Het doel:** één component beschrijft **hoe** een activiteit eruitziet; de gegevens bepalen **welke** activiteit zichtbaar is.

### 1.2 Wat zijn props?

**Props** (*properties*) zijn de gegevens die een component van een andere component ontvangt.

Stel dat een component `Greeting` een naam moet tonen:

```tsx
interface GreetingProps {
  name: string;
}

function Greeting({ name }: GreetingProps) {
  return <p>Welkom, {name}!</p>;
}

export default function App() {
  return (
    <main>
      <Greeting name="Amina" />
      <Greeting name="Youssef" />
      <Greeting name="Sara" />
    </main>
  );
}
```

We definiëren `Greeting` één keer. Toch toont de browser drie verschillende begroetingen:

```text
Welkom, Amina!
Welkom, Youssef!
Welkom, Sara!
```

Lees de eerste aanroep als: *toon de component Greeting en geef de waarde 'Amina' door als prop `name`*.

### 1.3 Parent en child

In het vorige voorbeeld is `App` de **parent** en `Greeting` de **child**.

```text
App (parent)
 ├─ Greeting (name = "Amina")
 ├─ Greeting (name = "Youssef")
 └─ Greeting (name = "Sara")
```

De gegevens worden **van parent naar child** doorgegeven. In deze les leest de child alleen wat hij ontvangt. In les 3 leren we hoe een child een actie kan melden aan de parent via een callback.

Vergelijk dit met een gewone functie:

```typescript
function greet(name: string): string {
  return `Welkom, ${name}!`;
}

const message = greet('Amina');
```

Bij een component is het idee vergelijkbaar, maar React geeft props als **één object** door. `Greeting` is bovendien bedoeld om JSX te beschrijven in plaats van alleen tekst te berekenen.

### 1.4 Een props-object en destructuring

Zonder destructuring kun je dit schrijven:

```tsx
interface GreetingProps {
  name: string;
}

function Greeting(props: GreetingProps) {
  return <p>Welkom, {props.name}!</p>;
}
```

De parameter `props` is een object met de eigenschap `name`. Omdat we destructuring al kennen uit JavaScript, schrijven we meestal:

```tsx
function Greeting({ name }: GreetingProps) {
  return <p>Welkom, {name}!</p>;
}
```

Beide varianten werken hetzelfde. De TypeScript-annotatie `: GreetingProps` hoort bij de **volledige parameter**: het object waaruit we `name` halen.

### 1.5 Strings, getallen, booleans en expressies doorgeven

In JSX kun je een string rechtstreeks tussen aanhalingstekens doorgeven. Voor JavaScript-expressies gebruik je accolades.

```tsx
interface EventInfoProps {
  title: string;
  capacity: number;
  online: boolean;
}

function EventInfo({ title, capacity, online }: EventInfoProps) {
  return (
    <article>
      <h2>{title}</h2>
      <p>Plaatsen: {capacity}</p>
      <p>{online ? 'Online' : 'Op de campus'}</p>
    </article>
  );
}

export default function App() {
  const remainingPlaces = 18;

  return (
    <main>
      <EventInfo title="Webworkshop" capacity={remainingPlaces} online={false} />
      <EventInfo title="Digitale infosessie" capacity={100} online />
    </main>
  );
}
```

Let op:

- `title="Webworkshop"` geeft een string door.
- `capacity={remainingPlaces}` geeft het getal uit een variabele door.
- `capacity={100}` geeft een getal door, geen string.
- `online={false}` geeft de boolean `false` door.
- Alleen `online` schrijven betekent `online={true}`.

TypeScript controleert of de doorgegeven waarden overeenkomen met de types. `capacity="18"` levert een typefout op, want een string is geen `number`.

### Oefening 1 — Herbruikbare cursuskaart

Maak een **losse oefening** door `src/App.tsx` tijdelijk te vervangen. Bouw een component `CourseCard` die ontvangt:

| Prop | Type | Verplicht? |
| --- | --- | --- |
| `title` | `string` | Ja |
| `credits` | `number` | Ja |
| `teacher` | `string` | Ja |

De component toont een `<article>` met de titel, het aantal studiepunten en de naam van de docent.

1. Maak `CourseCardProps` als interface.
2. Schrijf `CourseCard` als gewone functie en gebruik destructuring.
3. Gebruik de component in `App` voor **Web Development** (5 studiepunten, docent Noor) en **Databases** (4 studiepunten, docent Karim).
4. Verander alleen een propwaarde in `App` en controleer het resultaat.
5. Probeer tijdelijk `credits="5"`. Welke fout geeft TypeScript? Herstel ze.

**Controle:** je hebt één `CourseCard`-functie, maar twee verschillende kaarten. De volledige oplossing staat achteraan.

---

## 2. Props typeren met TypeScript

### 2.1 Het contract van een component

Een interface beschrijft welke props een component verwacht. Het is als een **afspraak** tussen parent en child:

```tsx
interface ActivityBadgeProps {
  label: string;
  count: number;
}

function ActivityBadge({ label, count }: ActivityBadgeProps) {
  return <p>{label}: {count}</p>;
}
```

Een parent moet dan alle verplichte props meegeven:

```tsx
<ActivityBadge label="Workshops" count={4} />
```

Deze twee aanroepen zijn niet correct:

```tsx
// <ActivityBadge label="Workshops" />      // count ontbreekt.
// <ActivityBadge label="Workshops" count="4" /> // count is een string.
```

TypeScript controleert dit tijdens het ontwikkelen. De interface verschijnt niet als JavaScript in de browser. Zoals je bij TypeScript Basics zag, controleert een type **niet automatisch** externe gegevens tijdens uitvoering.

### 2.2 Optionele props met `?`

Sommige eigenschappen wil je alleen voor bepaalde toepassingen gebruiken. Bijvoorbeeld: een kaart kan *uitgelicht* zijn, maar dat hoeft niet altijd.

```tsx
interface MessageProps {
  text: string;
  highlighted?: boolean;
}

function Message({ text, highlighted = false }: MessageProps) {
  return (
    <p className={highlighted ? 'highlighted' : ''}>
      {text}
    </p>
  );
}

export default function App() {
  return (
    <main>
      <Message text="Gewone melding" />
      <Message text="Belangrijke melding" highlighted />
    </main>
  );
}
```

`highlighted?: boolean` betekent dat de prop mag ontbreken. Met `highlighted = false` geven we de prop een **standaardwaarde** wanneer ze ontbreekt of `undefined` is.

`className` krijgt hier conditioneel de tekst `'highlighted'` of een lege string. De precieze CSS kun je bijvoorbeeld toevoegen met `.highlighted { font-weight: bold; }`.

**Belangrijk onderscheid:** `?` geeft aan dat de prop optioneel is; `= false` bepaalt de standaardwaarde binnen de functie. Dat zijn twee verschillende taken.

### 2.3 Een object doorgeven in plaats van veel losse props

Een activiteit heeft meerdere eigenschappen. We kunnen ze afzonderlijk doorgeven:

```tsx
<ActivityCard
  title="Sportavond"
  category="Sport"
  description="Kom samen sporten."
  location="Sporthal campus"
  capacity={40}
/>
```

Dat werkt, maar wanneer al die waarden samen één activiteit beschrijven, is een object vaak overzichtelijker.

Eerst maken we een domeintype in `src/types.ts`:

```typescript
export interface Activity {
  readonly id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  capacity: number;
}
```

Daarna beschrijven we het contract van de component. In `src/components/ActivityCard.tsx`:

```tsx
import type { Activity } from '../types';

interface ActivityCardProps {
  activity: Activity;
}

export default function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <article className="activity-card">
      <p className="category">{activity.category}</p>
      <h3>{activity.title}</h3>
      <p>{activity.description}</p>
      <p className="activity-meta">Locatie: {activity.location}</p>
      <p className="activity-meta">Plaatsen: {activity.capacity}</p>
    </article>
  );
}
```

De component weet **hoe** een activiteit weergegeven moet worden, maar **niet welke** activiteit het is. De data komt van buitenaf.

In `src/App.tsx`:

```tsx
import ActivityCard from './components/ActivityCard';
import type { Activity } from './types';

export default function App() {
  const activity: Activity = {
    id: 'a1',
    title: 'Workshop Git & GitHub',
    category: 'Workshop',
    description: 'Leer samenwerken en versies beheren.',
    location: 'Campus Kortrijk — Lokaal B204',
    capacity: 25,
  };

  return <ActivityCard activity={activity} />;
}
```

Merk op dat de JSX **`activity={activity}`** schrijft. De eerste `activity` is de naam van de prop; de tweede verwijst naar de variabele. Je mag de variabele een andere naam geven:

```tsx
// Bijvoorbeeld, als je een variabele `workshop` van type Activity hebt:
// <ActivityCard activity={workshop} />
```

De propnaam links blijft altijd `activity`. De variabele rechts mag `activity`, `workshop` of iets anders heten, zolang de variabele een geldig `Activity`-object bevat.

### 2.4 Waarom `import type`?

`Activity` is een TypeScript-interface. Ze bestaat alleen tijdens de typecontrole. Daarom importeren we haar met:

```typescript
import type { Activity } from '../types';
```

`ActivityCard` is wél een functie die React tijdens uitvoering gebruikt. Daarom importeren we die zonder `type`:

```typescript
import ActivityCard from './components/ActivityCard';
```

Dit sluit aan op de modulekennis uit TypeScript Basics. De gebruikte importpaden zijn relatief ten opzichte van het bestand waarin de import staat.

### 2.5 Props zijn alleen-lezen invoer

Een child mag de ontvangen props niet rechtstreeks aanpassen. Dit is **fout**:

```tsx
// Voorbeeld van wat je NIET moet doen:
function WrongActivityCard({ activity }: ActivityCardProps) {
  activity.title = 'Veranderde titel'; // Wijzigt een ontvangen object.
  return <h3>{activity.title}</h3>;
}
```

Een propobject wijzigen is geen geldige manier om de interface te beheren. De parent blijft eigenaar van de gegevens die hij doorgeeft. In les 3 leren we hoe we veranderlijke gegevens bewaren met **state** en hoe we updates correct uitvoeren.

Een readonly TypeScript-type kan bepaalde wijzigingen al blokkeren, maar ook zonder `readonly` blijft de React-regel dezelfde: **verander geen ontvangen props of hun objecten tijdens het renderen**.

Het is wél toegestaan om een waarde te berekenen voor de weergave:

```tsx
function CapacityLabel({ capacity }: { capacity: number }) {
  const label = capacity === 0 ? 'Volzet' : `${capacity} plaatsen vrij`;
  return <p>{label}</p>;
}
```

Hier veranderen we `capacity` niet. We berekenen alleen een nieuwe tekst op basis van de ontvangen waarde.

### Oefening 2 — Van vaste data naar props

Vertrek van de `ActivityCard` uit les 1. Doe deze oefening in een apart oefenproject of in een tijdelijke werkversie van Campus Events.

1. Maak het bestand `src/types.ts` met de interface `Activity` uit § 2.3.
2. Verwijder het hardgecodeerde `activity`-object **uit** `ActivityCard`.
3. Laat `ActivityCard` één verplichte prop `activity: Activity` ontvangen.
4. Maak in `App` twee `Activity`-objecten: **Workshop Git & GitHub** (25 plaatsen) en **Sportavond** (40 plaatsen).
5. Toon beide objecten via `<ActivityCard activity={...} />`.
6. Probeer een activiteit door te geven zonder `location`. Waarom is dit een typefout?
7. Geef `ActivityCard` de optionele prop `featured?: boolean`, met standaardwaarde `false`. Toon uitsluitend bij een uitgelichte kaart de tekst `Uitgelicht`.

**Controle:** de twee kaarten hebben verschillende gegevens; ze gebruiken dezelfde JSX-structuur. Alleen het aangewezen bestand bevat de markup van een activiteitenkaart.

---

## 3. Lijsten renderen met `map()`

### 3.1 Van losse kaarten naar een array

Stel dat Campus Events twintig activiteiten heeft. We willen niet twintig keer `<ActivityCard />` uitschrijven. Als de activiteiten uit een array komen, kan React ze op basis van die data weergeven.

We kennen `map()` al uit JavaScript:

```typescript
const numbers = [1, 2, 3];
const doubled = numbers.map((number) => number * 2);

console.log(doubled); // [2, 4, 6]
```

`map` doorloopt een array en maakt een **nieuwe array** met het resultaat van de callback voor elk element.

In React kan die callback JSX teruggeven:

```tsx
export default function App() {
  const subjects = ['JavaScript', 'TypeScript', 'React'];

  return (
    <main>
      <h1>Vakken</h1>
      <ul>
        {subjects.map((subject) => (
          <li key={subject}>{subject}</li>
        ))}
      </ul>
    </main>
  );
}
```

De uitkomst is een lijst met drie `<li>`-elementen. De accolades rondom de `map()`-expressie geven aan dat we JavaScript in JSX gebruiken.

### 3.2 Objecten in een array

Voor activiteiten gebruiken we objecten, zoals we in TypeScript Basics hebben geleerd:

```tsx
interface SimpleActivity {
  id: string;
  title: string;
}

export default function App() {
  const activities: SimpleActivity[] = [
    { id: 'a1', title: 'Workshop Git & GitHub' },
    { id: 'a2', title: 'Sportavond' },
    { id: 'a3', title: 'Gastlezing AI' },
  ];

  return (
    <main>
      <h1>Activiteiten</h1>
      <ul>
        {activities.map((activity) => (
          <li key={activity.id}>{activity.title}</li>
        ))}
      </ul>
    </main>
  );
}
```

`map()` geeft achtereenvolgens ieder object door aan de callback. Met `activity.title` lezen we de titel van dat object.

### 3.3 Een lijst met componenten

We kunnen de `<li>`-inhoud vervangen door een eigen component. Hier is een **volledig zelfstandig voorbeeld**:

```tsx
interface Subject {
  id: string;
  name: string;
}

interface SubjectCardProps {
  subject: Subject;
}

function SubjectCard({ subject }: SubjectCardProps) {
  return <article><h2>{subject.name}</h2></article>;
}

export default function App() {
  const subjects: Subject[] = [
    { id: 's1', name: 'JavaScript' },
    { id: 's2', name: 'TypeScript' },
    { id: 's3', name: 'React' },
  ];

  return (
    <main>
      {subjects.map((subject) => (
        <SubjectCard key={subject.id} subject={subject} />
      ))}
    </main>
  );
}
```

We schrijven slechts één `SubjectCard`-component. De array bepaalt hoeveel kaarten verschijnen en welke naam elke kaart toont.

### 3.4 Waarom heeft React een `key` nodig?

Wanneer een `map()` meerdere JSX-elementen maakt, moet elk direct gemaakt element een **stabiele, unieke `key` binnen zijn lijst** krijgen:

```tsx
subjects.map((subject) => (
  <SubjectCard key={subject.id} subject={subject} />
))
```

Met die key herkent React welk lijstitem bij welk gegeven hoort. Dat wordt nog belangrijker zodra je later items kunt toevoegen, verwijderen of sorteren.

**Kies een echte, stabiele identifier uit de data**, bijvoorbeeld een id:

```tsx
<ActivityCard key={activity.id} activity={activity} />
```

Vermijd deze oplossingen:

```tsx
// Geen stabiele identiteit als items van volgorde veranderen:
// <ActivityCard key={index} activity={activity} />

// Verandert bij iedere nieuwe weergave:
// <ActivityCard key={Math.random()} activity={activity} />
```

De array-index is alleen in beperkte, aantoonbaar onveranderlijke lijsten bruikbaar. Voor onze activiteiten gebruiken we altijd het `id`, zodat de gewoonte meteen correct is.

**Belangrijk:** `key` is een speciaal hulpmiddel voor React en wordt **niet** als gewone prop doorgegeven. Als `ActivityCard` het id nodig heeft, kan ze dat hier lezen via `activity.id`.

### 3.5 Waar plaats je de `key`?

Plaats de key op het **element dat je rechtstreeks in `map()` teruggeeft**.

Correct:

```tsx
{activities.map((activity) => (
  <ActivityCard key={activity.id} activity={activity} />
))}
```

Niet de juiste plaats:

```tsx
// Geen key op de direct gerenderde ActivityCard:
// {activities.map((activity) => <ActivityCard activity={activity} />)}
```

Een key op de `<article>` **binnen** `ActivityCard` zou de ontbrekende key op de component in deze `map()` niet oplossen.

### 3.6 Data in een apart bestand plaatsen

Zodra meerdere componenten gegevens gebruiken, is het handig om de data niet langer in `App.tsx` uit te schrijven. Maak bijvoorbeeld:

**`src/types.ts`**

```typescript
export interface Activity {
  readonly id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  capacity: number;
}
```

**`src/data/activities.ts`**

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
  },
  {
    id: 'a2',
    title: 'Sportavond',
    category: 'Sport',
    description: 'Een sportieve avond met andere studenten.',
    location: 'Sporthal campus',
    capacity: 40,
  },
];
```

`App.tsx` kan de array vervolgens importeren:

```typescript
import { activities } from './data/activities';
```

Het onderscheid is nu duidelijk:

- **`types.ts`:** welke eigenschappen heeft een activiteit?
- **`data/activities.ts`:** welke activiteiten bestaan er in onze oefengegevens?
- **`ActivityCard.tsx`:** hoe ziet één activiteit eruit?
- **`App.tsx`:** waar tonen we die onderdelen op de pagina?

De gegevens zijn nog lokaal en statisch. Later kunnen ze uit een API komen zonder dat we voor elke activiteit een nieuwe kaartcomponent hoeven te schrijven.

### Oefening 3 — Vakkenlijst uit gegevens

Maak een nieuw, zelfstandig voorbeeld in `src/App.tsx`:

1. Beschrijf `Course` met `id: string`, `title: string` en `credits: number`.
2. Maak minstens drie cursussen in een array `courses: Course[]`.
3. Maak `CourseCard`, met één prop `course: Course`.
4. Gebruik `courses.map()` om de kaarten te tonen.
5. Gebruik voor elke kaart `key={course.id}`.
6. Voeg een vierde cursus **alleen in de array** toe. Controleer dat de vierde kaart automatisch verschijnt.
7. Verwijder de `key` tijdelijk en bekijk de browserconsole. Herstel daarna de code.

**Controle:** je hoeft de JSX met `<CourseCard />` maar één keer te schrijven.

---

## 4. Conditioneel renderen en lege toestanden

Een lijst kan leeg zijn. Een activiteit kan volzet zijn. Je wilt dan niet dezelfde boodschap tonen als wanneer er wel plaatsen beschikbaar zijn.

In React gebruiken we hiervoor gewone JavaScript-voorwaarden.

### 4.1 Een eenvoudige `if`

```tsx
interface AvailabilityProps {
  capacity: number;
}

function Availability({ capacity }: AvailabilityProps) {
  if (capacity === 0) {
    return <p>Volzet</p>;
  }

  return <p>{capacity} plaatsen vrij</p>;
}

export default function App() {
  return (
    <main>
      <Availability capacity={0} />
      <Availability capacity={12} />
    </main>
  );
}
```

De eerste component toont `Volzet`, de tweede `12 plaatsen vrij`. Beide waarden komen van props.

### 4.2 Een ternary in JSX

Je kunt dezelfde keuze rechtstreeks in JSX schrijven:

```tsx
function Availability({ capacity }: AvailabilityProps) {
  return (
    <p>
      {capacity === 0 ? 'Volzet' : `${capacity} plaatsen vrij`}
    </p>
  );
}
```

De syntax is `voorwaarde ? waardeAlsWaar : waardeAlsOnwaar`. Gebruik ze voor een eenvoudige keuze. Bij ingewikkelde logica is een gewone `if` vaak leesbaarder.

### 4.3 Alleen iets tonen wanneer een voorwaarde waar is

Voor kleine extra elementen gebruiken we ook `&&`:

```tsx
interface HighlightProps {
  title: string;
  featured: boolean;
}

function Highlight({ title, featured }: HighlightProps) {
  return (
    <article>
      {featured && <p>Uitgelicht</p>}
      <h2>{title}</h2>
    </article>
  );
}
```

Dit toont het label alleen wanneer `featured` waar is. Let erop dat de linkerzijde een **boolean** is. Bij `{count && <p>...</p>}` kan React het getal `0` tonen wanneer `count` nul is. Schrijf dan liever `{count > 0 && <p>...</p>}`.

### 4.4 Een lege array herkennen

`map()` over een lege array levert een lege array op. Dat veroorzaakt op zichzelf geen fout, maar de gebruiker ziet dan misschien alleen een titel zonder inhoud.

```tsx
interface Course {
  id: string;
  title: string;
}

interface CourseListProps {
  courses: Course[];
}

function CourseList({ courses }: CourseListProps) {
  if (courses.length === 0) {
    return <p>Er zijn momenteel geen cursussen.</p>;
  }

  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>{course.title}</li>
      ))}
    </ul>
  );
}

export default function App() {
  const courses: Course[] = [];
  return <main><h1>Cursussen</h1><CourseList courses={courses} /></main>;
}
```

Hier retourneert `CourseList` een duidelijke boodschap voordat de lijst wordt opgebouwd. Probeer daarna in `App` één of meer cursussen toe te voegen.

### 4.5 Een getypte lijstprop

Een lijstcomponent ontvangt vaak een array als prop:

```tsx
import type { Activity } from '../types';

interface ActivityListProps {
  activities: readonly Activity[];
}
```

`readonly Activity[]` betekent dat `ActivityList` de array via die prop niet mag aanpassen met bijvoorbeeld `push()`. De component hoeft de array alleen te **lezen** om kaarten te maken.

**Let op:** dit maakt niet automatisch de eigenschappen van elk `Activity`-object readonly. De React-afspraak blijft dat we ontvangen data niet muteren.

### Oefening 4 — Volzet en geen resultaten

Maak een zelfstandig voorbeeld of breid je oplossing van oefening 3 uit.

1. Gebruik een interface `Workshop` met `id`, `title` en `capacity`.
2. Maak een `WorkshopCard` die `Volzet` toont bij capaciteit `0`, en anders het aantal plaatsen.
3. Maak `WorkshopList` met een prop `workshops: readonly Workshop[]`.
4. Toon een melding `Geen workshops gevonden.` wanneer de lijst leeg is.
5. Toon bij een gevulde lijst één `WorkshopCard` per item, met `key={workshop.id}`.
6. Test met een lege lijst, met een workshop met `0` plaatsen en met een workshop met `15` plaatsen.

**Controle:** alle drie de situaties geven een duidelijke weergave, zonder `useState` of eventhandlers.

---

## 5. Compositie met `children`

We kunnen nu verschillende gegevens aan dezelfde component doorgeven. Maar soms willen we **verschillende inhoud** in dezelfde visuele structuur plaatsen.

Denk aan een sectie met een titel en daaronder wisselende inhoud. In plaats van telkens dezelfde `<section>` te schrijven, maken we een algemene `Section`-component.

### 5.1 Wat is `children`?

We kennen JSX met een openings- en sluitingstag:

```tsx
<section>
  <h2>Nieuws</h2>
  <p>Nieuwe activiteiten zijn aangekondigd.</p>
</section>
```

Een eigen component kan ook inhoud **tussen** zijn tags ontvangen:

```tsx
<Panel>
  <p>Welkom in het infopaneel.</p>
</Panel>
```

Die inhoud komt in de speciale prop `children` terecht.

### 5.2 `ReactNode` gebruiken

Maak een eenvoudig paneel:

```tsx
import type { ReactNode } from 'react';

interface PanelProps {
  title: string;
  children: ReactNode;
}

function Panel({ title, children }: PanelProps) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <main>
      <Panel title="Belangrijke info">
        <p>De lessen beginnen om 9 uur.</p>
      </Panel>

      <Panel title="Mee te brengen">
        <ul>
          <li>Laptop</li>
          <li>Oplader</li>
        </ul>
      </Panel>
    </main>
  );
}
```

**Dezelfde `Panel`** krijgt de ene keer een paragraaf en de andere keer een lijst. De component bepaalt de structuur, maar de parent kiest de inhoud.

`ReactNode` is een type uit React voor inhoud die React kan weergeven: onder andere tekst, getallen, JSX-elementen en `null`. We gebruiken `import type` omdat dit enkel een type is.

### 5.3 Het verschil tussen een gewone prop en `children`

Een gewone prop beschrijft een benoemd gegeven:

```tsx
<Panel title="Belangrijke info">...</Panel>
```

De inhoud tussen de tags wordt `children`:

```tsx
<Panel title="Belangrijke info">
  <p>De inschrijvingen zijn geopend.</p>
</Panel>
```

Binnen `Panel` gebruiken we `{title}` voor de titel en `{children}` voor de doorgegeven inhoud.

### 5.4 Een `Section`-component voor Campus Events

In les 1 schreven we meerdere secties met bijna dezelfde structuur. Die kunnen we combineren:

**`src/components/Section.tsx`**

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

We houden de bestaande CSS-klasse `section`. Met `id` kunnen navigatielinks naar de juiste sectie verwijzen. De code leidt uit datzelfde `id` ook een id voor de titel af, zodat `aria-labelledby` naar het juiste element verwijst.

Gebruik deze component zo:

```tsx
<Section id="info" title="Over Campus Events">
  <p>Ontdek laagdrempelige activiteiten voor studenten.</p>
</Section>
```

Of geef een hele component door als child:

```tsx
<Section id="overzicht" title="Alle activiteiten">
  <ActivityList activities={activities} />
</Section>
```

De `Section`-component hoeft niets te weten over het type inhoud dat tussen de tags staat.

**Maak niet automatisch voor elk `<div>`- of `<section>`-element een nieuwe React-component.** Hergebruik is zinvol wanneer een onderdeel een duidelijke, terugkerende structuur of verantwoordelijkheid heeft.

### Oefening 5 — Herbruikbaar infopaneel

Maak een aparte oefening met `InfoPanel`:

1. `InfoPanel` ontvangt `title: string` en `children: ReactNode`.
2. Toon de titel in een `<h2>` binnen een `<section>`.
3. Gebruik `InfoPanel` in `App` voor `Contact`: met een paragraaf en een e-mailadres.
4. Gebruik dezelfde `InfoPanel` opnieuw voor `Afspraken`: met een `<ul>` van minimaal drie afspraken.
5. Verander alleen de inhoud tussen de componenttags. Controleer dat je niets aan `InfoPanel` hoeft te wijzigen.

**Controle:** de component is niet afhankelijk van vaste contactgegevens of een specifieke lijst.

---

## 6. Veelvoorkomende fouten herkennen

### 6.1 Verplichte props vergeten

```tsx
interface TitleProps {
  text: string;
}

function Title({ text }: TitleProps) {
  return <h2>{text}</h2>;
}

// <Title /> // Typefout: text ontbreekt.
```

TypeScript helpt je hier omdat de props-interface aangeeft dat `text` verplicht is.

### 6.2 Een verkeerd type doorgeven

```tsx
interface SeatCountProps {
  count: number;
}

function SeatCount({ count }: SeatCountProps) {
  return <p>{count} plaatsen</p>;
}

// <SeatCount count="25" /> // String in plaats van number.
```

`count={25}` is wel correct.

### 6.3 Een variabele als tekst doorgeven

```tsx
const title = 'Sportavond';

// Dit geeft letterlijk "title" door:
// <Greeting name="title" />

// Dit geeft de waarde uit de variabele door:
// <Greeting name={title} />
```

### 6.4 Geen key in een lijst

```tsx
// Mist een key voor het directe lijstitem:
// {activities.map((activity) => <ActivityCard activity={activity} />)}
```

Je krijgt doorgaans een React-waarschuwing in de browserconsole. Zorg dat de key op het direct gemaakte element staat en afkomstig is uit de data.

### 6.5 Het verkeerde type import gebruiken

```typescript
import type { Activity } from './types';
import ActivityCard from './components/ActivityCard';
```

Importeer de interface als type en de component als gewone waarde.

### 6.6 Twee verschillende verantwoordelijkheden door elkaar halen

Een lijstcomponent die ook zelf willekeurige data aanmaakt, is minder herbruikbaar dan een lijstcomponent die de data ontvangt. Houd het onderscheid helder:

```text
activities.ts  →  concrete gegevens
ActivityList   →  één lijst van activiteiten tonen
ActivityCard   →  één activiteit tonen
App            →  pagina samenstellen
```

### Oefening 6 — Onderzoek en herstel fouten

Bekijk de code hieronder zonder alle fouten meteen te corrigeren:

```tsx
interface EventProps {
  title: string;
  capacity: number;
}

function EventCard({ title, capacity }: EventProps) {
  return <article><h2>{title}</h2><p>{capacity} plaatsen</p></article>;
}

export default function App() {
  const events = [
    { id: 'e1', title: 'Workshop', capacity: 20 },
    { id: 'e2', title: 'Sportavond', capacity: 30 },
  ];

  return (
    <main>
      <EventCard title="Workshop" capacity="20" />
      {events.map((event) => (
        <EventCard title="event.title" capacity={event.capacity} />
      ))}
    </main>
  );
}
```

1. Welke typefout staat in de eerste `EventCard`?
2. Wat zal de titel van de twee kaarten uit `map()` zijn? Waarom?
3. Welke React-waarschuwing kun je verwachten bij de lijst?
4. Corrigeer de drie problemen en laat de kaart buiten de `map()` weg: toon uiteindelijk alleen de twee activiteiten uit de array.
5. Controleer met `npm run check` en `npm run build`.

---

## 7. Geïntegreerde opdracht — Campus Events, versie 2

We bouwen nu verder op de app uit les 1. Het doel is niet om een volledig nieuwe website te maken, maar om de **statische, herhaalde inhoud om te bouwen naar herbruikbare componenten die gegevens ontvangen**.

### 7.1 Wat moet er veranderen?

In versie 1:

- had `ActivityCard` één activiteit hardgecodeerd;
- toonde `UpcomingActivities` twee vaste `<li>`-elementen;
- bevatten meerdere secties dezelfde JSX-structuur.

In versie 2:

- komen activiteiten uit `src/data/activities.ts`;
- ontvangt `ActivityCard` de activiteit als prop;
- maakt `ActivityList` meerdere kaarten met `map()`;
- toont de kaart een duidelijk label bij een uitgelichte of volzette activiteit;
- geeft `ActivityList` een lege toestand weer;
- gebruiken meerdere secties dezelfde `Section`-component met `children`.

De `Header`, `Hero` en `Footer` uit les 1 blijven herkenbaar. Je hoeft hun teksten en uiterlijk niet opnieuw te ontwerpen.

### 7.2 Verwacht resultaat

```text
┌────────────────────────────────────────────────────────────┐
│ Campus Events                         Activiteiten | Info   │
├────────────────────────────────────────────────────────────┤
│ ONTDEK DE CAMPUS                                           │
│ Maak meer mee tijdens je studentenleven                    │
│ Workshops, sport en ontmoetingen op één plaats.            │
│                                                            │
│ Uitgelichte activiteit                                     │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ UITGELICHT  •  WORKSHOP                                │ │
│ │ Workshop Git & GitHub                                  │ │
│ │ Leer samenwerken en versies beheren.                   │ │
│ │ Locatie: Campus Kortrijk — Lokaal B204                  │ │
│ │ 25 plaatsen vrij                                       │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                            │
│ Alle activiteiten                                          │
│ ┌────────────────────────┐ ┌───────────────────────────┐   │
│ │ Workshop Git & GitHub  │ │ Sportavond                │   │
│ │ 25 plaatsen vrij       │ │ 40 plaatsen vrij          │   │
│ └────────────────────────┘ └───────────────────────────┘   │
│ ┌────────────────────────┐ ┌───────────────────────────┐   │
│ │ Gastlezing AI          │ │ Studieatelier             │   │
│ │ Volzet                 │ │ 15 plaatsen vrij          │   │
│ └────────────────────────┘ └───────────────────────────┘   │
│                                                            │
│ Over Campus Events                                         │
│ Ontdek laagdrempelige activiteiten voor studenten.         │
├────────────────────────────────────────────────────────────┤
│ © 2026 Campus Events                                       │
└────────────────────────────────────────────────────────────┘
```

De schets toont de inhoud, niet de exacte afmetingen of CSS-kleuren. De uitgelichte activiteit staat ook in het volledige activiteitenoverzicht. Dat is in deze oefening bewust toegestaan: we gebruiken **dezelfde activiteitdata** op twee plaatsen, maar kunnen die verschillend presenteren.

### 7.3 Bestandsstructuur

Gebruik deze structuur:

```text
src/
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── ActivityCard.tsx
│   ├── ActivityList.tsx
│   ├── Section.tsx
│   └── Footer.tsx
├── data/
│   └── activities.ts
├── types.ts
├── App.tsx
├── index.css
└── main.tsx
```

`UpcomingActivities.tsx` uit les 1 wordt niet langer gebruikt. Je mag het bestand verwijderen nadat `App.tsx` is aangepast. Bewaar `main.tsx` zoals in de werkende startversie.

### 7.4 Gegeven activiteitdata

Maak `src/types.ts`:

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

`featured?` is in deze oefening een optionele eigenschap van de **data**. Daarmee kunnen we bepalen welke activiteit in de uitgelichte sectie terechtkomt. Dat is iets anders dan de eventuele opmaakprop `featured` op `ActivityCard`.

Maak daarna **`src/data/activities.ts`** en zet deze vier objecten erin:

| id | titel | categorie | locatie | capaciteit | featured |
| --- | --- | --- | --- | ---: | --- |
| `a1` | Workshop Git & GitHub | Workshop | Campus Kortrijk — Lokaal B204 | 25 | `true` |
| `a2` | Sportavond | Sport | Sporthal campus | 40 | Niet opgegeven |
| `a3` | Gastlezing AI | Lezing | Aula 1 | 0 | Niet opgegeven |
| `a4` | Studieatelier | Studie | Bibliotheek campus | 15 | Niet opgegeven |

Gebruik voor de beschrijvingen deze teksten:

- `a1`: `Leer samenwerken en versies beheren.`
- `a2`: `Een sportieve avond met andere studenten.`
- `a3`: `Ontdek hoe AI toepassingen verandert.`
- `a4`: `Werk samen en bereid je voor op de examens.`

Exporteer de array als `activities: Activity[]`. De volledige inhoud staat in de oplossing; probeer ze eerst zelf samen te stellen.

### 7.5 Verplichte componenten

**`ActivityCard`**

- Ontvangt `activity: Activity`.
- Ontvangt optioneel `featured?: boolean` met standaard `false`.
- Toont categorie, titel, beschrijving, locatie en beschikbaarheid.
- Toont `Volzet` wanneer `activity.capacity === 0`.
- Toont anders bijvoorbeeld `25 plaatsen vrij`.
- Toont het label `Uitgelicht` wanneer de **prop** `featured` waar is.
- Gebruikt de bestaande klasse `activity-card` en eventueel extra klassen voor opmaak.
- Bevat geen hardgecodeerde activiteitgegevens.

**`ActivityList`**

- Ontvangt `activities: readonly Activity[]`.
- Geeft `Geen activiteiten gevonden.` terug wanneer de array leeg is.
- Toont anders een lijst met `ActivityCard`-componenten op basis van `map()`.
- Gebruikt bij iedere kaart `key={activity.id}`.
- Wijzigt de ontvangen array of objecten niet.

**`Section`**

- Ontvangt `id: string`, `title: string` en `children: ReactNode`.
- Toont een `<section>` met de klasse `section` en een `<h2>`.
- Geeft de inhoud uit `children` weer onder de titel.
- Maakt een samenhangende koppeling tussen `aria-labelledby` en het id van de titel.

**`App`**

- Gebruikt `Header`, `Hero`, `ActivityCard`, `ActivityList`, `Section` en `Footer`.
- Importeert de activiteiten uit `data/activities.ts`.
- Zoekt de uitgelichte activiteit met `activities.find((activity) => activity.featured === true)`.
- Houdt rekening met de mogelijkheid dat `.find()` niets vindt.
- Toont een sectie `Uitgelichte activiteit` met id `activiteiten`.
- Toont een sectie `Alle activiteiten` met `ActivityList`.
- Toont de informatiesectie met id `info`.
- Gebruikt geen `useState`, effect of klikhandler.

### 7.6 CSS aanvullen

Behoud de volledige basis-CSS uit les 1 in `src/index.css`. Voeg onderaan deze nieuwe regels toe:

```css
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
```

De CSS is meegeleverd zodat je je hoofdzakelijk op React kunt concentreren. Je hoeft geen nieuwe CSS-layouttechnieken te onderzoeken om de opdracht af te werken.

### 7.7 Controleer het resultaat

- [ ] De pagina bevat dezelfde header, hero en footer als in les 1.
- [ ] Alle vier de activiteiten komen uit één gegevensbestand.
- [ ] `ActivityCard` bevat geen vaste activiteitgegevens meer.
- [ ] Dezelfde kaartcomponent toont meerdere activiteiten.
- [ ] De Git & GitHub-workshop verschijnt als uitgelichte kaart én in het overzicht.
- [ ] Gastlezing AI toont `Volzet`.
- [ ] De andere activiteiten tonen het correcte aantal vrije plaatsen.
- [ ] `ActivityList` toont een melding als je tijdelijk `activities={[]}` doorgeeft.
- [ ] De lijst bevat stabiele keys op basis van ids; de browserconsole geeft geen key-waarschuwing.
- [ ] De `Section`-component wordt voor meerdere secties gebruikt.
- [ ] De navigatielinks werken nog steeds.
- [ ] `npm run check` en `npm run build` slagen zonder fouten.

### 7.8 Test wat er gebeurt wanneer de data verandert

Voer deze kleine controles uit zonder de JSX van `ActivityCard` aan te passen:

1. Verander de capaciteit van **Sportavond** van 40 naar 0. De kaart moet `Volzet` tonen.
2. Voeg een vijfde activiteit toe aan `activities.ts`. Ze moet automatisch in het overzicht verschijnen.
3. Verander de titel van één activiteit. De titel op de kaart moet automatisch volgen.
4. Geef `ActivityList` tijdelijk een lege array. De melding moet verschijnen. Herstel daarna de originele array.
5. Maak tijdelijk alle `featured`-waarden onwaar of laat ze weg. Bij de uitgelichte sectie moet een duidelijke melding verschijnen, geen crash. Herstel daarna `a1`.

Als al deze tests lukken, is het onderscheid tussen **data** en **componentcode** correct toegepast.

### 7.9 Optionele uitbreiding

Werk de basis eerst volledig af. Als je daarna tijd hebt:

1. Voeg aan de data een categorie `Cultuur` toe met een extra activiteit.
2. Maak een aparte `CategoryLabel`-component die een categorienaam als prop krijgt.
3. Maak een eenvoudige `ActivityCount`-component met `count: number` en toon boven het overzicht hoeveel activiteiten er zijn.
4. Voeg in `ActivityCard` een aparte CSS-klasse toe wanneer een activiteit volzet is.

Gebruik nog geen state, API of eventhandlers. Je hoeft ook nog geen interactieve categorie- of zoekfilter te bouwen: dat hoort bij les 3.

---

## 8. Zelfcontrole en thuiswerk

### Kan je deze vragen beantwoorden?

1. Welk probleem lossen props op dat we in les 1 nog hadden?
2. Wat is het verschil tussen een parent- en childcomponent?
3. Wat betekent `function Card({ title }: CardProps)`?
4. Wanneer gebruik je `name="Sara"` en wanneer `name={studentName}`?
5. Wat gebeurt er als je een verplichte prop vergeet?
6. Wat is het verschil tussen `featured?: boolean` en `featured = false`?
7. Waarom geven we een volledig `Activity`-object door in plaats van alle velden apart?
8. Waarom gebruiken we `import type` voor een interface?
9. Waarom mogen componenten hun ontvangen props niet rechtstreeks wijzigen?
10. Welke arraymethode gebruiken we om meerdere componenten te renderen?
11. Waarvoor dient de React-prop `key`? Waarom gebruiken we een id in plaats van de array-index?
12. Krijgt `ActivityCard` de `key` uit de lijst als gewone prop binnen?
13. Hoe toon je een duidelijke melding wanneer een array leeg is?
14. Wat geeft `activities.find(...)` terug wanneer niets gevonden wordt?
15. Wat is `children` en waarvoor gebruiken we `ReactNode`?
16. Wat moet je in Campus Events aanpassen om een vijfde activiteit te tonen?
17. Waarom is de code overzichtelijker wanneer `types.ts`, `activities.ts` en `ActivityCard.tsx` verschillende verantwoordelijkheden hebben?

### Thuiswerk

Werk **Campus Events, versie 2** volledig af. Zorg dat alle controles uit § 7.7 en § 7.8 werken.

Maak daarnaast een **kleine variant** buiten Campus Events: bijvoorbeeld een lijst van workshops of boeken. Gebruik dezelfde principes: een getypt object, een array, een herbruikbare kaart, `map()` met `key` en een lege toestand. De opmaak mag eenvoudig zijn.

Controleer je code:

```bash
npm run check
npm run build
```

Maak een Git-commit als je project een Git-repository is:

```bash
git add .
git commit -m "Render Campus Events activities with typed props and lists"
```

**Vooruitblik:** in les 3 voegen we interactie toe met events en `useState`. Vanaf die les beginnen we ook stap voor stap aan het eigen project. Je hoeft voor les 2 nog geen eigen eindproject te implementeren.
