import ActivityCard from "./components/ActivityCard";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import UpcomingActivities from "./components/UpcomingActivities";

export default function App() {
  return (
    <>
      <Header />
      <main className="page">
        <Hero />
        <ActivityCard />
        <UpcomingActivities />
        <section id="info" className="section">
          <p>Over Campus Events</p>
          <p>Ontdek laagdrempelige activiteiten voor studenten.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
