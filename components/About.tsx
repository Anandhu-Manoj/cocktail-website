import React from "react";
import Image from "next/image";
import { FaStar, FaCocktail, FaLeaf, FaClock } from "react-icons/fa";

const About: React.FC = () => {
  return (
    <section id="about" className="w-full bg-black text-white relative z-40">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: text/content */}
        <div className="space-y-6">
          <span className="inline-block uppercase py-2 px-4 bg-white text-black rounded-full font-semibold text-sm">
            Best Cocktails
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
            Where every detail matters — from muddle to garnish
          </h2>

          <p className="text-sm text-gray-200 max-w-xl">
            Every cocktail we serve is a reflection of our obsession with craft.
            We source fresh ingredients, balance flavours with precision and finish
            each drink with a signature garnish. The result is an experience — not
            just a drink.
          </p>

          <div className="flex items-center gap-6 mt-4">
            <div>
              <div className="flex items-center gap-1 text-yellow-400 text-2xl">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <div className="text-white font-bold text-2xl mt-1">
                <span className="text-yellow-300 text-3xl">4.5</span> / 5
              </div>
              <div className="text-sm text-gray-300 mt-1">12,000+ happy customers</div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#cocktails" className="inline-block bg-yellow-400 text-black px-5 py-3 rounded-md font-semibold shadow hover:opacity-95">
                Explore Menu
              </a>
              <a href="#contact" className="inline-block border border-gray-700 px-5 py-3 rounded-md text-sm text-gray-200 hover:bg-gray-900">
                Book a Table
              </a>
            </div>
          </div>

          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <li className="flex items-start gap-3">
              <span className="text-yellow-300 text-xl"><FaCocktail /></span>
              <div>
                <div className="font-semibold">Signature Drinks</div>
                <div className="text-sm text-gray-300">Curated menu of originals</div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-yellow-300 text-xl"><FaLeaf /></span>
              <div>
                <div className="font-semibold">Fresh Ingredients</div>
                <div className="text-sm text-gray-300">Seasonal & locally sourced</div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-yellow-300 text-xl"><FaClock /></span>
              <div>
                <div className="font-semibold">Fast Service</div>
                <div className="text-sm text-gray-300">Quick, friendly, and skilled</div>
              </div>
            </li>
          </ul>
        </div>

        {/* Right: image / decorative */}
        <div className="w-full flex justify-center md:justify-end">
          <div className="relative w-72 h-80 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/abt1.png"
              alt="Cocktail closeup"
              fill
              sizes="(max-width: 768px) 280px, 380px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
