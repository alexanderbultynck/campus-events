import type { Activity } from "../types";

interface ActivityCardProps {
    activity: Activity;
    featured?: boolean;
    isFavorite: boolean;
    isSelected: boolean;
    onToggleFavorite: (id: string) => void;
    onSelect: (id: string) => void;
    onEdit: (id: string) => void;
}

export default function ActivityCard({
    activity,
    featured = false,
    isFavorite,
    isSelected,
    onToggleFavorite,
    onSelect,
    onEdit
}: ActivityCardProps) {
    const availability = activity.capacity === 0 ? 'Volzet' : `${activity.capacity} plaatsen`;

    const cardClassName = featured
        ? 'activity-card activity-card--featured'
        : 'activity-card';

    const statusClassName = activity.capacity === 0
        ? 'activity-status activity-status--full'
        : 'activity-status';

    return (
        <article className={cardClassName}>
            {featured && (
                <p className="featured-label">Uitgelicht</p>
            )}
            <p className="category">{activity.category}</p>
            <p>{activity.title}</p>
            <p>{activity.description}</p>
            <p className="activity-meta">Locatie: {activity.location}</p>
            <p className={statusClassName}>{availability}</p>
            <div className="card-actions">
                <button
                    type="button"
                    className="edit-button"
                    onClick={() => onEdit(activity.id)}>
                    Bewerk
                </button>
                <button
                    type="button"
                    aria-pressed={isFavorite}
                    onClick={() => onToggleFavorite(activity.id)}>
                    {isFavorite ? 'Verwijder favoriet' : 'Voeg toe aan favorieten'}
                </button>
                <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelect(activity.id)}>
                    {isSelected ? 'Geselecteerd' : 'Selecteer'}
                </button>
            </div>
        </article>
    );
}