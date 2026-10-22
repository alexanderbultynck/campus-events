export default function ActivityCard() {
    const title = 'Sportavond';
    const location = 'Sporthal campus';

    return (
        <article>
            <h3>{title}</h3>
            <p>Categorie: Sport</p>
            <p>Locatie: {location}</p>
        </article>
    );
}