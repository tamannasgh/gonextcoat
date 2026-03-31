// src/components/Services.jsx
import {useState} from "react";
import {Link} from "react-router-dom";
import interior from "/images/interior.jpeg";
import exterior from "/images/exterior.jpeg";

const services = [
  {
    image: interior,
    tag: "Interior",
    heading: "Interior Painting",
    points: [
      {
        title: "Precision Wall & Ceiling Coating",
        description: "Flawless coverage and sharp lines that define your living space."
      },
      {
        title: "Architectural Detailing",
        description: "High-durability finishes for crown molding, wainscoting, and baseboards that create a high-end, custom look."
      },
      {
        title: "Substrate Preparation",
        description: "We believe a great paint job is 70% preparation. We carefully fill, sand, and caulk to ensure a gallery-smooth finish."
      }
    ]
  },
  {
    image: exterior,
    tag: "Exterior",
    heading: "Exterior Painting",
    points: [
      {
        title: "High-Performance Siding Systems",
        description: "We use premium, weather-resistant coatings designed to withstand Maryland's seasons while restoring your home's curb appeal."
      },
      {
        title: "The Grand Entrance",
        description: "Professional refinishing for front doors — the single most impactful way to elevate your home's first impression."
      },
      {
        title: "Moisture & Decay Defense",
        description: "Beyond aesthetics, we scrape, prime, and seal to lock out moisture and prevent costly long-term damage."
      }
    ]
  }
];

export default function Services() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((p) => (p - 1 + services.length) % services.length);
  const next = () => setCurrent((p) => (p + 1) % services.length);

  const service = services[current];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-8">

        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary" />
            <span className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">What We Do</span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-gray-500 text-base leading-relaxed max-w-2xl mx-auto">
            Whether it's a focused interior refresh or a full exterior restoration, we apply the same professional-grade project management and precise attention to detail to every square inch of your property.
          </p>
        </div>

        {/* Carousel wrapper with side arrows */}
        <div className="relative flex items-center gap-4">

          {/* Left Arrow */}
          <button
            onClick={prev}
            className="shrink-0 w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-all duration-200 cursor-pointer shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Card */}
          <div className="flex-1 rounded-2xl overflow-hidden border border-gray-100 shadow-lg shadow-gray-200/60 bg-white">
            <div className="flex flex-col md:flex-row">

              {/* Image */}
              <div className="w-full md:w-2/5 shrink-0">
                <img
                  key={current}
                  src={service.image}
                  alt={service.heading}
                  className="w-full h-full object-cover"
                  style={{maxHeight: "420px", minHeight: "280px"}}
                />
              </div>

              {/* Content */}
              <div className="w-full md:w-3/5 flex flex-col justify-between px-10 py-10">

                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="h-px w-8 bg-primary" />
                    <span className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">{service.tag}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    {service.heading}
                  </h3>

                  <div className="flex flex-col gap-5">
                    {service.points.map((point, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-gray-900 mb-0.5">{point.title}</p>
                          <p className="text-sm text-gray-500 leading-relaxed">{point.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="h-px bg-gray-100 my-6" />
                  <div className="flex items-center justify-between">
                    <Link
                      to="/contact"
                      className="px-6 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-[#f37f21] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                    >
                      Request Your Precision Quote
                    </Link>
                    <span className="text-xs text-gray-300">
                      {current + 1} / {services.length}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={next}
            className="shrink-0 w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-all duration-200 cursor-pointer shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

        </div>
        <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-100">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4 text-center">The NextCoat Standard</p>
          <div className="flex flex-wrap justify-center gap-7">
            {["Liability & Workers Comp Insurance", "Daily Site Clean-up & Organization", "Final Walkthrough with Principal"].map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-white border border-gray-100 shadow-md rounded-lg px-4 py-3">
                <svg className="w-4 h-4 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-sm text-gray-600 font-medium whitespace-nowrap">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}