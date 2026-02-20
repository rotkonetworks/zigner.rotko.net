import { lazy, Suspense } from "solid-js";
import Nav from "./components/Nav";
import Hero from "./components/Hero";

const Features = lazy(() => import("./components/Features"));
const Security = lazy(() => import("./components/Security"));
const Install = lazy(() => import("./components/Install"));
const Networks = lazy(() => import("./components/Networks"));
const Learn = lazy(() => import("./components/Learn"));
const Downloads = lazy(() => import("./components/Downloads"));
const Footer = lazy(() => import("./components/Footer"));

export default function App() {
  return (
    <div class="font-mono min-h-screen bg-bg text-text">
      <Nav />
      <main>
        <Hero />
        <Suspense>
          <Features />
          <Security />
          <Install />
          <Networks />
          <Learn />
          <Downloads />
        </Suspense>
      </main>
      <Suspense>
        <Footer />
      </Suspense>
    </div>
  );
}
