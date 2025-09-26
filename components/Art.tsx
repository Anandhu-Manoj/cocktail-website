import React from "react";
import Image from "next/image";

const images = [
  { src: "/images/abt1.png", alt: "Cocktail art 1" },
  { src: "/images/abt2.png", alt: "Cocktail art 2" },
  { src: "/images/abt3.png", alt: "Cocktail art 3" },
  { src: "/images/abt4.png", alt: "Cocktail art 4" },
  { src: "/images/abt5.png", alt: "Cocktail art 5" },
];

const Art: React.FC = () => {
  return (
    <section id="art" className="w-full bg-black text-white relative z-30">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: heading + copy */}
        <div>
          <span className="inline-block uppercase py-2 px-4 bg-white text-black rounded-full font-semibold text-sm">
            Gallery
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mt-4">Artful cocktails & moments</h2>

          <p className="text-sm text-gray-200 mt-4 max-w-xl">
            A curated selection of visuals capturing our craft, ambience and the small details that make each cocktail memorable.
          </p>

          <p className="text-sm text-gray-400 mt-6">Hover any image to preview. Tap to view on mobile.</p>
        </div>

        {/* Right: image collage */}
        <div className="w-full flex justify-center md:justify-end">
          <div className="grid grid-cols-2 gap-3 w-[360px] md:w-[420px]">
            {images.slice(0,4).map((img, idx) => (
              <div key={idx} className="relative rounded-xl overflow-hidden h-36 md:h-44 bg-gray-800 hover:scale-105 transform transition">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 768px) 160px, 210px" />
              </div>
            ))}
            <div className="relative rounded-xl overflow-hidden h-36 md:h-44 col-span-2 bg-gray-800">
              <Image src={images[4].src} alt={images[4].alt} fill className="object-cover" sizes="(max-width: 768px) 320px, 420px" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Art;
