import type { Activity } from "../types";
import ActivityCard from "./ActivityCard";

interface ActivityListProps {
    activities: readonly Activity[];
    favoriteIds: readonly string[];
    selectedId: string | null;
    onToggleFavorite: (id: string) => void;
    onSelect: (id: string) => void;
    onEdit: (id: string) => void;
}

export default function ActivityList({
    activities,
    favoriteIds,
    selectedId,
    onToggleFavorite,
    onSelect,
    onEdit
}: ActivityListProps) {
    if (activities.length === 0) {
        return <p role="status">Geen Activiteiten gevonden.</p>;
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
                    onEdit={onEdit}
                />
            ))}
        </div>
    )
}