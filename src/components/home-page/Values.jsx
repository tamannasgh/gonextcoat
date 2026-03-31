// src/components/Values.jsx

const values = [
  {
    number: "01",
    heading: "Financial Integrity",
    description: "We value precision over \"guesstimates.\" We provide line-item digital quotes that are guaranteed. With NextCoat, the price we shake hands on is the price you pay — no hidden fees, no mid-project surprises, and no \"contractor math.\""
  },
  {
    number: "02",
    heading: "Process-Driven Excellence",
    description: "We replace chaos with corporate-grade project management. Using professional-grade scheduling and communication tools, we ensure your project hits every milestone on time. You'll always know exactly who is in your home and what the day's goals are."
  },
  {
    number: "03",
    heading: "A Local Legacy",
    description: "We aren't a revolving-door franchise; we are your neighbors in Fulton. Our reputation is built one home at a time. We treat your property's long-term value as a personal investment in our own community."
  }
];

export default function Values() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary" />
            <span className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">Our Values</span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            The NextCoat Difference
          </h2>
          <p className="text-gray-500 text-base leading-relaxed max-w-2xl mx-auto">
            We elevate the painting industry with data driven discipline, transparent accountability, and a deep commitment to the communities we serve.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((value) => (
            <div
              key={value.number}
              className="group bg-gray-50 border border-gray-100 rounded-xl p-8 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-4xl font-bold text-primary/60 group-hover:text-primary/80 transition-colors duration-300">
                {value.number}
              </span>
              <h3 className="text-lg font-bold text-gray-900 mt-4 mb-3">
                {value.heading}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}