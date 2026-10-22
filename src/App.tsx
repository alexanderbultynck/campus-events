import ActivityCard from "./components/ActivityCard";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <p>Welkom bij onze activiteiten</p>
        <ActivityCard />
      </main>
      <Footer />
    </>
  );
}
