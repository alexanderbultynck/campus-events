import type { Activity } from "../types";

interface ActivityCardProps {
    activity: Activity;
    featured?: boolean;
}

export default function ActivityCard({ activity, featured = false }: ActivityCardProps) {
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
        </article>
    );
}