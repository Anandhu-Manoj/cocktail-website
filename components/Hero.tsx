"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import Image from "next/image";
import React from "react";

const Hero = () => {
  useGSAP(() => {
    const HeroSplit = new SplitText(".title", {
      type: "chars,words",
    });
    const paragraohSplit = new SplitText(".subtitles", {
      type: "lines",
    });
    HeroSplit.chars.forEach((chars)=>chars.classList.add('text-yellow-100'))
    gsap.from(HeroSplit.chars,{
        yPercent:100,
        duration:1.8,
        ease:'expo.out',
        stagger:0.05,

    })
    gsap.from(paragraohSplit.lines,{
        opacity:0,
         yPercent:100,
        duration:1.8,
        ease:'expo.out',
        stagger:0.06,
        delay:1

    })

    gsap.timeline({
        scrollTrigger:{
            trigger:"#hero",
            start:"top top",
            end:"bottom top",
            scrub:true

        }
    })
    .to(".left-leaf",{y:400},0)
    .to(".right-leaf",{y:-400},0)
  }, []);
  return (
    <section id="hero" className="noisy relative min-h-screen bg-black mt-0">
      <h1 className="title text-yellow-100 text-8xl font-extrabold text-center mt-20">
        COCKTAIL
      </h1>
      <Image
        className="left-leaf absolute left-0 top-0"
        src="/images/hero-left-leaf.png"
        alt="image"
        width={300}
        height={300}
      />
      <Image
        className="right-leaf absolute right-0 bottom-20 z-0"
        src="/images/hero-right-leaf.png"
        alt="image"
        width={200}
        height={200}
      />

      <div className="body">
        <div className="content">
          <div className=" space-y-5 hidden md:block absolute bottom-30 left-10">
            <p className="text-yellow-100 font-thin text-2xl text-center mt-10  me-50">
              cool.crisp.classic
            </p>
            <p className="subtitles text-center font-extrabold text-5xl text-yellow-100">
              Sip the spirit <br /> of summer
            </p>
          </div>
          <div className="space-y-5 bg-transparent hidden md:block absolute bottom-30 right-10">
            <p className="subtitles text-yellow-100 font-thin text-2xl text-center bg-transparent mt-10  me-10 w-[400px] flex-wrap">
              Every cocktail we serve is a reflection of our obsession with
              detail — from the first muddle to the final garnish. That care is
              what turns a simple drink into something truly memorable.{" "}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
