import { useState } from "react";
import ActivityCard from "./components/ActivityCard";
import ActivityList from "./components/ActivityList";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Section from "./components/Section";
import { activities } from "./data/activities";
import SearchFilters from "./components/SearchFilters";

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
    && (!onlyAvailable || activity.capacity > 0)
  );

  const favoriteCount = favoriteIds.length;
  const featuredActivity = activities.find((activity) => activity.featured === true);
  const selectedActivity = activities.find((activity) => activity.id === selectedId);

  function toggleFavorite(id: string): void {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favoriteId) => favoriteId !== id) : [...prev, id]
    );
  }

  return (
    <>
      <Header favoriteCount={favoriteCount} />
      <main className="page">
        <Hero />
        <Section id="activiteiten" title="Uitgelichte activiteit">
          {featuredActivity === undefined
            ? (<p>Er is momenteel geen uitgelichte activiteit.</p>)
            : (<ActivityCard
              activity={featuredActivity}
              featured
              isFavorite={favoriteIds.includes(featuredActivity.id)}
              isSelected={selectedId === featuredActivity.id}
              onToggleFavorite={toggleFavorite}
              onSelect={setSelectedId} />)
          }
        </Section>

        <Section id="overzicht" title="Alle activiteiten">
          <SearchFilters
            query={query}
            category={category}
            onlyAvailable={onlyAvailable}
            onQueryChange={setQuery}
            onCategoryChange={setCategory}
            onAvailableChange={setOnlyAvailable} />
          <p role="status" className="result-count">
            {visibleActivities.length} van {activities.length} activiteiten zichtbaar
          </p>
          <ActivityList
            activities={visibleActivities}
            favoriteIds={favoriteIds}
            selectedId={selectedId}
            onToggleFavorite={toggleFavorite}
            onSelect={setSelectedId} />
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
