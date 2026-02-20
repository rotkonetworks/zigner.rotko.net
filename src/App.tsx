import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Networks from "./components/Networks";
import Downloads from "./components/Downloads";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div class="font-mono min-h-screen bg-bg text-text">
      <Nav />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Networks />
        <Downloads />
      </main>
      <Footer />
    </div>
  );
}
