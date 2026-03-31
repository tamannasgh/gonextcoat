import About from "../components/home-page/About";
import Gallery from "../components/home-page/Gallery";
import Hero from "../components/home-page/Hero";
import Process from "../components/home-page/Process";
import Services from "../components/home-page/Services";
import Values from "../components/home-page/Values";


export default function Home() {
  return (
    <div>
      {/* Hero */}
      <Hero />

      {/* About Us */}
      <About />

      {/* Our Values */}
      <Values />

      {/* Services Preview */}
      <Services />

      {/* Process Preview */}
      <Process />

      {/* Gallery Preview */}
      <Gallery />

      {/* CTA Banner */}
      <section id="cta" className="py-24 bg-primary">
        <p className="text-white text-center">CTA Banner</p>
      </section>

    </div>
  );
}