export default function Header() {
    const title = 'Campus events';

    return (
        <header>
            <h1>{title}</h1>
            <nav>
                <a href="#activiteiten">Activiteiten</a>
                <a href="#info">Info</a>
            </nav>
        </header>
    );
}