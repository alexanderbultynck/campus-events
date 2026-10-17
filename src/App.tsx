export default function App() {
  const location = 'lokaal B204';
  const participants = 18;

  return (
    <main>
      <h1>Activiteiten</h1>
      <section className="activity-card">
        <h2>Workschop webdevelopment</h2>
        <p>Locatie: {location}</p>
        <p>Aantal deelnemers: {participants}</p>
      </section>
    </main>
  );
}
