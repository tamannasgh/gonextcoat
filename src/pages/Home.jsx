import About from "../components/home-page/About";
import Hero from "../components/home-page/Hero";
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
      <section id="process-preview" className="py-24 bg-gray-50">
        <p className="text-gray-400 text-center">Process Preview Section</p>
      </section>

      {/* Gallery Preview */}
      <section id="gallery-preview" className="py-24 bg-white">
        <p className="text-gray-400 text-center">Gallery Preview Section</p>
      </section>

      {/* CTA Banner */}
      <section id="cta" className="py-24 bg-primary">
        <p className="text-white text-center">CTA Banner</p>
      </section>

    </div>
  );
}