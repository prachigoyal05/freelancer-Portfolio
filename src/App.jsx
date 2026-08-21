import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SelectedWork from "./components/SelectedWork";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative">
      <div className="facet" />
      <div className="grain" />
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
