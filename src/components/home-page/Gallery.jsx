// src/components/GalleryPreview.jsx
import {useState} from "react";
import g1 from "/images/gallery/g1.jpeg";
import g2 from "/images/gallery/g2.jpeg";
import g3 from "/images/gallery/g3.jpeg";
import g4 from "/images/gallery/g4.jpeg";
import g5 from "/images/gallery/g5.jpeg";
import g6 from "/images/gallery/g6.jpeg";

const images = [g1, g2, g3, g4, g5, g6];

const Overlay = () => (
  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-11 h-11 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
      <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 8v6M8 11h6" />
      </svg>
    </div>
  </div>
);

export default function Gallery() {
  const [selected, setSelected] = useState(null);



  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-8">

        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary" />
            <span className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">Our Work</span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            Portfolio of Precision
          </h2>
          <p className="text-gray-500 text-base leading-relaxed max-w-2xl mx-auto">
            See how we're elevating Maryland living — transforming interiors and exteriors from the Baltimore suburbs to the Capital Region — with a steadfast commitment to quality, durability, and precise execution.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-12 grid-rows-2 gap-3 h-145">

          {/* g1 — large */}
          <div onClick={() => setSelected(images[0])} className="col-span-5 row-span-2 relative group overflow-hidden rounded-2xl cursor-pointer">
            <img src={images[0]} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <Overlay />
          </div>

          {/* g2 */}
          <div onClick={() => setSelected(images[1])} className="col-span-4 row-span-1 relative group overflow-hidden rounded-2xl cursor-pointer">
            <img src={images[1]} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <Overlay />
          </div>

          {/* g3 */}
          <div onClick={() => setSelected(images[2])} className="col-span-3 row-span-1 relative group overflow-hidden rounded-2xl cursor-pointer">
            <img src={images[2]} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <Overlay />
          </div>

          {/* g4 */}
          <div onClick={() => setSelected(images[3])} className="col-span-2 row-span-1 relative group overflow-hidden rounded-2xl cursor-pointer">
            <img src={images[3]} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <Overlay />
          </div>

          {/* g5 */}
          <div onClick={() => setSelected(images[4])} className="col-span-3 row-span-1 relative group overflow-hidden rounded-2xl cursor-pointer">
            <img src={images[4]} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <Overlay />
          </div>

          {/* g6 */}
          <div onClick={() => setSelected(images[5])} className="col-span-2 row-span-1 relative group overflow-hidden rounded-2xl cursor-pointer">
            <img src={images[5]} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <Overlay />
          </div>

        </div>

      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6"
          onClick={() => setSelected(null)}
        >
          <button
            onClick={() => setSelected(null)}
            className="absolute top-6 right-6 w-10 h-10 cursor-pointer rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={selected}
            alt=""
            className="max-w-4xl max-h-[85vh] w-full object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </section>
  );
}