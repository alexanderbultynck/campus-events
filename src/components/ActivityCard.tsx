export default function ActivityCard() {
    const title = 'Workshop Git & Github';
    const location = 'Campus Kortrijk - Lokaal B204';
    const capacity = 25;
    const description = 'Leer samenwerken en versies beheren.'

    return (
        <section className="activity-card section" id="activiteiten">
            <h2>Uitgelichte activiteit</h2>
            <article className="activity-meta">
                <h3>{title}</h3>
                <p>{description}</p>
                <p>Locatie: {location}</p>
                <br />
                <p>Plaatsen: {capacity}</p>
            </article>
        </section>
    );
}