import type { Activity } from "../types";
import ActivityCard from "./ActivityCard";

interface ActivityListProps {
    readonly activities: Activity[];
}

export default function ActivityList({ activities }: ActivityListProps) {
    if (activities.length === 0) {
        return <p>Geen Activiteiten gevonden.</p>;
    }

    return (
        <div className="activity-grid">
            {activities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
            ))}
        </div>
    )
}