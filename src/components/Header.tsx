export default function Header() {
    const title = 'Campus events';

    return (
        <header className="site-header">
            <div className="header-inner">
                <h1 className="brand">{title}</h1>
                <nav className="site-nav">
                    <a href="#activiteiten">Activiteiten</a>
                    <a href="#info">Info</a>
                </nav>
            </div>
        </header>
    );
}