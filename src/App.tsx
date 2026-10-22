import ActivityCard from "./components/ActivityCard";
import Footer from "./components/Footer";
import Header from "./components/Header";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <p>Welkom bij onze activiteiten</p>
        <ActivityCard />
      </main>
      <Footer />
    </>
  );
}
