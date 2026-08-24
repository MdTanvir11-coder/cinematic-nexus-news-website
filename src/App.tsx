import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BreakingNews from "./components/BreakingNews";
import TopStories from "./components/TopStories";
import World from "./components/World";
import Technology from "./components/Technology";
import Climate from "./components/Climate";
import Culture from "./components/Culture";
import Investigations from "./components/Investigations";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Ticker from "./components/Ticker";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[var(--color-bg)] text-black">
      <Navbar />
      <main>
        <Hero />
        <BreakingNews />
        <TopStories />
        <World />
        <Technology />
        <Climate />
        <Culture />
        <Investigations />
        <Newsletter />
      </main>
      <Footer />
      <Ticker />
    </div>
  );
}
