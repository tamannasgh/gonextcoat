// src/components/AboutPreview.jsx
import {Link} from "react-router-dom";
import ana from "/images/ana-img.jpeg";

export default function About() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-8">

        {/* Heading — centered */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary" />
            <span className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">About Us</span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold leading-snug tracking-tight text-gray-900 mb-4">
            A New Standard of Professionalism <br className="hidden md:block" /> in the Painting Industry
          </h2>
          <p className="text-gray-500 text-base leading-relaxed max-w-2xl mx-auto">
            At NextCoat Painting, we believe a premium paint job is about more than just the color on the wall. We've redefined the painting experience for homeowners throughout the greater Maryland area by focusing on the integrity of the process, the transparency of the partnership, and the professional standards held by the team you invite into your home.
          </p>
        </div>

        {/* Card */}
        <div className="flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-xl shadow-gray-200/80 border border-gray-100">

          {/* Photo */}
          <div className="w-full md:w-2/5 shrink-0">
            <img
              src={ana}
              alt="Ana — Project Advocate"
              className="w-full h-full object-cover object-top"
              style={{minHeight: "380px", maxHeight: "460px"}}
            />
          </div>

          {/* Promise */}
          <div className="w-full md:w-3/5 bg-white flex flex-col justify-between px-10 py-10">

            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-primary" />
                <span className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">Her Promise to You</span>
              </div>

              <span className="text-6xl text-primary/60 font-serif leading-none select-none">"</span>

              <blockquote className="text-gray-500 leading-loose italic -mt-2">
                "I'm here to take the logistics off your plate. We honor the trust you place in us by treating your home with the same physical care and reliability we expect in our own.
                <br /><br />
                And you can rest assured that we will treat your pets (like our puppy, Woodford!) and your property with the utmost respect."
              </blockquote>
            </div>

            <div>
              <div className="h-px bg-gray-100 my-6" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Ana</p>
                  <p className="text-gray-400 text-xs tracking-wide mt-0.5">Project Advocate, NextCoat Painting</p>
                </div>
                <Link
                  to="/about"
                  className="px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-[#f37f21] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  Learn More
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}