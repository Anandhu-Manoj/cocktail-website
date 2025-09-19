import React from "react";
import { FaStar } from "react-icons/fa";

const About = () => {
  return (
    <section id="about" className="w-full min-h-screen bg-black relative z-40 ">
      <div className="w-full flex justify-between text-white max-w-6xl mx-auto px-6">
        <div className="about-heading flex flex-col gap-5 my-10 text-start">
          <span className="uppercase  w-[200px] py-3 bg-white text-black text-center rounded-4xl font-semibold">
            Best Cocktails
          </span>
          <p className="text-4xl font-extrabold  w-[400px] flex-wrap">
            Where every detail matters—from muddle to garnish
          </p>
        </div>
        <div className="about-discription flex flex-col">
          <p className="text-sm text-white w-[400px] flex-wrap mt-10">
            Every cocktail we serve is a reflection of our <br /> obsession with detail
            — from the first muddle to the <br /> final garnish. That care is what
            turns a simple drink <br />into something truly memorable.
          </p>
          <span className="flex gap-1 text-white my-5 text-2xl">
            <FaStar/>
            <FaStar/>
            <FaStar/>
            <FaStar/>
            <FaStar/>
          </span>
          <span className="text-white text-3xl font-bold">
           <span className="text-4xl text-yellow-100">4.5</span> /5
          </span>
          <span className="text-white font-semibold ">
            More than +12000  customers
          </span>

        </div>
      </div>
    </section>
  );
};

export default About;
