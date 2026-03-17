import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Benefits } from "./components/Benefits";
import { Classes } from "./components/Classes";
import { Community } from "./components/Community";
import { Testimonials } from "./components/Testimonials";
import { Gallery } from "./components/Gallery";
import { Schedule } from "./components/Schedule";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Benefits />
      <Classes />
      <Community />
      <Testimonials />
      <Gallery />
      <Schedule />
      <Contact />
      <Footer />
    </div>
  );
}
