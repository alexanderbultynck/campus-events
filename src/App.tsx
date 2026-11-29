import { useState } from "react";
import ActivityCard from "./components/ActivityCard";
import ActivityList from "./components/ActivityList";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Section from "./components/Section";
import { activities as initialActivities } from "./data/activities";
import SearchFilters from "./components/SearchFilters";
import type { Activity, CreateActivityInput } from "./types";
import ActivityForm from "./components/ActivityForm";
import { emptyActivityFormValues, toFormValues } from "./utils/activityForm";

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleActivities = activities.filter((activity) =>
    activity.title.toLowerCase().includes(normalizedQuery)
    && (category === 'all' || activity.category === category)
    && (!onlyAvailable || activity.capacity > 0)
  );

  const favoriteCount = favoriteIds.length;
  const featuredActivity = activities.find((activity) => activity.featured === true);
  const selectedActivity = activities.find((activity) => activity.id === selectedId);
  const editingActivity = activities.find((a) => a.id === editingId) ?? null;

  function toggleFavorite(id: string): void {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favoriteId) => favoriteId !== id) : [...prev, id]
    );
  }

  function handleSave(input: CreateActivityInput): void {
    if (editingId === null) {
      const newActivity: Activity = {
        id: crypto.randomUUID(),
        ...input,
      };
      setActivities((prev) => [...prev, newActivity]);
      setFeedback(`Activiteit "${input.title}" is toegevoegd.`);
    } else {
      setActivities((prev) =>
        prev.map((activity) =>
          activity.id === editingId ? { ...activity, ...input } : activity
        )
      );
      setEditingId(null);
      setFeedback(`Wijzigingen voor "${input.title}" zijn opgeslagen.`);
    }
  }

  function handleEdit(id: string): void {
    setEditingId(id);
    setFeedback(null);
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
              onSelect={setSelectedId} 
              onEdit={handleEdit}/>)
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
            onSelect={setSelectedId}
            onEdit={handleEdit} />
        </Section>

        <Section title={editingActivity ? 'Activiteit bewerken' : 'Nieuwe activiteit toevoegen'} id="activity-form">
          {feedback && <p className="save-feedback" role="status">{feedback}</p>}

          {editingActivity ? (
            <ActivityForm
              key={`edit-${editingActivity.id}`}
              initialValues={toFormValues(editingActivity)}
              submitLabel="Wijzigingen opslaan"
              onSave={handleSave}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <ActivityForm
              key="new"
              initialValues={emptyActivityFormValues}
              submitLabel="Activiteit toevoegen"
              onSave={handleSave}
            />
          )}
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
