// src/components/ProcessPreview.jsx
import {Link} from "react-router-dom";
import p1 from "/images/process1.jpeg";
import p2 from "/images/process2.jpeg";
import p3 from "/images/process3.jpeg";
import p4 from "/images/process4.jpeg";
import p5 from "/images/process5.jpeg";

const steps = [
  {number: "01", heading: "Precision Quoting", image: p1},
  {number: "02", heading: "The Protection Phase", image: p2},
  {number: "03", heading: "Curated Specifications", image: p3},
  {number: "04", heading: "Active Project Management", image: p4},
  {number: "05", heading: "White-Glove Walkthrough", image: p5},
];

export default function Process() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-8">

        {/* Heading */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary" />
            <span className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">How We Work</span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            Our Process
          </h2>
          <p className="text-gray-500 text-base leading-relaxed max-w-xl mx-auto">
            Every project follows the same disciplined, transparent process — so you always know what to expect.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-primary" />

          <div className="flex flex-col gap-0">
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div key={step.number} className="relative flex items-center gap-0">

                  {/* Left side */}
                  <div className={`w-1/2 px-10 my-5 flex ${isLeft ? "justify-end" : "justify-start"}`}>
                    {isLeft ? (
                      <img
                        src={step.image}
                        alt={step.heading}
                        className="w-full max-w-sm h-50 object-cover rounded-xl shadow-md shadow-gray-200"
                      />
                    ) : (
                      <div className="text-right max-w-xs">
                        <span className="text-5xl font-bold text-primary/80">{step.number}</span>
                        <h3 className="text-xl font-bold text-gray-900 mt-2">{step.heading}</h3>
                      </div>
                    )}
                  </div>

                  {/* Dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary border-4 shadow-md z-10" />

                  {/* Right side */}
                  <div className={`w-1/2 px-10 flex ${isLeft ? "justify-start" : "justify-end"}`}>
                    {isLeft ? (
                      <div className="max-w-xs">
                        <span className="text-5xl font-bold text-primary/80">{step.number}</span>
                        <h3 className="text-xl font-bold text-gray-900 mt-2">{step.heading}</h3>
                      </div>
                    ) : (
                      <img
                        src={step.image}
                        alt={step.heading}
                        className="w-full max-w-sm h-50 object-cover rounded-xl shadow-md shadow-gray-200"
                      />
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-[#f37f21] hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all duration-200"
          >
            Start With Step 01  —  It's Free
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
}