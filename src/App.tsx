import { useEffect, useState } from 'react';
import type { Activity, AsyncState, CreateActivityInput } from './types';
import { getActivities } from './api/activities';
import Header from './components/Header';
import Hero from './components/Hero';
import ActivityCard from './components/ActivityCard';
import ActivityForm from './components/ActivityForm';
import ActivityList from './components/ActivityList';
import SearchFilters from './components/SearchFilters';
import Section from './components/Section';
import Footer from './components/Footer';
import { emptyActivityFormValues, toFormValues } from './utils/activityForm';

export default function App() {
  const [activityState, setActivityState] = useState<AsyncState<Activity[]>>({
    status: 'loading',
  });
  const [retryNumber, setRetryNumber] = useState(0);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;

    async function load(): Promise<void> {
      setActivityState({ status: 'loading' });

      try {
        const data = await getActivities(controller.signal);

        if (!ignore) {
          setActivityState({ status: 'success', data });
        }
      } catch (error: unknown) {
        if (!ignore && !controller.signal.aborted) {
          setActivityState({
            status: 'error',
            error: error instanceof Error ? error.message : 'Onbekende fout.',
          });
        }
      }
    }

    void load();

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [retryNumber]);

  const activities = activityState.status === 'success'
    ? activityState.data
    : [];

  const normalizedQuery = query.trim().toLowerCase();

  const visibleActivities = activities.filter((activity) =>
    activity.title.toLowerCase().includes(normalizedQuery)
    && (category === 'all' || activity.category === category)
    && (!onlyAvailable || activity.capacity > 0),
  );

  const favoriteCount = favoriteIds.length;
  const featuredActivity = activities.find((activity) => activity.featured === true);
  const selectedActivity = activities.find((activity) => activity.id === selectedId);
  const editingActivity = activities.find((activity) => activity.id === editingId);

  function retry(): void {
    setActivityState({ status: 'loading' });
    setRetryNumber((previous) => previous + 1);
  }

  function toggleFavorite(id: string): void {
    setFavoriteIds((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id],
    );
  }

  function startEditing(id: string): void {
    setEditingId(id);
    setFeedback('');
  }

  function handleSave(input: CreateActivityInput): void {
    if (editingId === null) {
      const newActivity: Activity = {
        id: crypto.randomUUID(),
        ...input,
      };

      setActivityState((previous) =>
        previous.status === 'success'
          ? { status: 'success', data: [...previous.data, newActivity] }
          : previous,
      );
      setFeedback(`Activiteit “${newActivity.title}” is toegevoegd.`);
      return;
    }

    setActivityState((previous) =>
      previous.status === 'success' ?
        {
          status: 'success',
          data: previous.data.map((activity) =>
            activity.id === editingId ? { ...activity, ...input } : activity,
          ),
        }
        : previous,
    );
    setEditingId(null);
    setFeedback(`Activiteit “${input.title}” is aangepast.`);
  }

  return (
    <>
      <Header favoriteCount={favoriteCount} />
      <main className="page">
        <Hero />

        <Section id="activiteiten" title="Uitgelichte activiteit">
          {activityState.status === 'loading' && <p>Laden...</p>}
          {activityState.status === 'error' && <p>De uitgelichte activiteit is niet beschikbaar.</p>}
          {activityState.status === 'success' && (
            featuredActivity === undefined ? (
              <p>Er is momenteel geen uitgelichte activiteit.</p>
            ) : (
              <ActivityCard
                activity={featuredActivity}
                featured
                isFavorite={favoriteIds.includes(featuredActivity.id)}
                isSelected={selectedId === featuredActivity.id}
                onToggleFavorite={toggleFavorite}
                onSelect={setSelectedId}
                onEdit={startEditing}
              />
            )
          )}
        </Section>

        <Section id="overzicht" title="Alle activiteiten">
          {activityState.status === 'loading' && (
            <p role="status">Activiteiten laden...</p>
          )}

          {activityState.status === 'error' && (
            <div role="alert">
              <p>{activityState.error}</p>
              <button type="button" onClick={retry}>Opnieuw proberen</button>
            </div>
          )}

          {activityState.status === 'success' && activities.length === 0 && (
            <p role="status">Er zijn momenteel geen activiteiten in de API.</p>
          )}

          {activityState.status === 'success' && activities.length > 0 && (
            <>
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
                onEdit={startEditing}
              />
            </>
          )}
        </Section>

        <Section id="activiteit-formulier" title={
          editingActivity ? 'Activiteit bewerken' : 'Nieuwe activiteit'
        }>
          {feedback && (
            <p className="save-feedback" role="status">{feedback}</p>
          )}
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
