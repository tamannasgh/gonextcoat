// src/components/Hero.jsx
import {useState, useEffect} from "react";
import {Link} from "react-router-dom";
import hero1 from "/images/hero1.jpeg";
import hero2 from "/images/hero2.jpeg";
import hero3 from "/images/hero3.jpeg";

const images = [hero1, hero2, hero3];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">

      {/* Background Images */}
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000
            ${index === current ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {/* Dark Overlay — stronger so text is clearly visible */}
      <div className="absolute inset-0 bg-black/68" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">

        {/* Tag line */}
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-10 bg-primary" />
          <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Howard County, MD</span>
          <span className="h-px w-10 bg-primary" />
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6 max-w-4xl">
          Howard County's Choice for <span className="text-primary">Professional</span> Painting
        </h1>

        <p className="text-base md:text-lg text-white/80 max-w-xl mb-10 leading-relaxed">
          Professional painters serving Central MD & DC Suburbs. Interior & Exterior House Painters in Howard County.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
          <Link
            to="/contact"
            className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-[#f37f21] hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200"
          >
            Get A Free Estimate
          </Link>
          <Link
            to="/gallery"
            className="px-8 py-4 border border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200"
          >
            View Our Work
          </Link>
        </div>

      </div>

      {/* Stats — pinned to bottom, full width */}
      <div className="absolute bottom-16 left-0 right-0 z-10 flex justify-center items-center gap-8 md:gap-20 px-6">
        <div className="text-center">
          <p className="text-3xl font-bold text-white">500+</p>
          <p className="text-xs text-white/60 tracking-widest uppercase mt-1">Homes Painted</p>
        </div>
        <div className="h-10 w-px bg-white/20" />
        <div className="text-center">
          <p className="text-3xl font-bold text-white">10+</p>
          <p className="text-xs text-white/60 tracking-widest uppercase mt-1">Years Experience</p>
        </div>
        <div className="h-10 w-px bg-white/20" />
        <div className="text-center">
          <p className="text-3xl font-bold text-white">5★</p>
          <p className="text-xs text-white/60 tracking-widest uppercase mt-1">Google Rating</p>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1 rounded-full transition-all duration-300 cursor-pointer
              ${index === current ? "bg-primary w-8" : "bg-white/40 w-4"}`}
          />
        ))}
      </div>

    </section>
  );
}