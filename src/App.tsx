import ActivityCard from "./components/ActivityCard";
import ActivityList from "./components/ActivityList";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Section from "./components/Section";
import { activities } from "./data/activities";

export default function App() {
  const featuredActivity = activities.find((activity) => activity.featured === true);

  return (
    <>
      <Header />
      <main className="page">
        <Hero />
        <Section id="activiteiten" title="Uitgelichte activiteit">
          {featuredActivity === undefined
            ? (<p>Er is momenteel geen uitgelichte activiteit.</p>)
            : (<ActivityCard activity={featuredActivity} featured />)
          }
        </Section>
        <Section id="overzicht" title="Alle activiteiten">
          <ActivityList activities={activities} />
        </Section>
        <Section id="info" title="Info">
          <p>Binnenkort</p>
          <ul className="upcoming-list">
            <li>Sportavond - Sporthal campus</li>
            <li>Gastlezing AI - Aula 1</li>
          </ul>
        </Section>
      </main>
      <Footer />
    </>
  );
}
