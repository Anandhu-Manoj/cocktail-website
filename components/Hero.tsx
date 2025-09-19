"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitText } from "gsap/all";
import Image from "next/image";
import React, { useRef } from "react";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Title + paragraph animations
    const heroSplit = new SplitText(".title", { type: "chars" });
    const subtitleSplit = new SplitText(".subtitles", { type: "lines" });

    heroSplit.chars.forEach((c) => c.classList.add("text-yellow-100"));

    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.5,
      ease: "expo.out",
      stagger: 0.05,
    });

    gsap.from(subtitleSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.5,
      ease: "expo.out",
      stagger: 0.08,
      delay: 0.8,
    });

    // Leaves animation
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".left-leaf", { y: 200 }, 0)
      .to(".right-leaf", { y: -200 }, 0);

    // Video scroll scrub
 const video = videoRef.current;
let tween: gsap.core.Tween | null = null;

const onLoadedMetadata = () => {
  if (!video) return;
  video.pause();

  const dur = video.duration || 1;
  const obj = { time: 0 };

  // Create a smoother updater
  const setTime = gsap.quickTo(video, "currentTime", { duration: 0.2, ease: "power1.out" });

  tween = gsap.to(obj, {
    time: dur,
    ease: "none",
    onUpdate: () => {
      setTime(obj.time); // smoothly interpolates instead of jumping
    },
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
};

if (video) {
  if (video.readyState >= 1) onLoadedMetadata();
  else video.addEventListener("loadedmetadata", onLoadedMetadata);
}

    return () => {
      if (tween) {
        tween.scrollTrigger?.kill();
        tween.kill();
      }
      video?.removeEventListener("loadedmetadata", onLoadedMetadata);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative h-[100vh] flex items-center justify-center overflow-hidden mt-30"
    >
      {/* Background Video */}
      <div className="fixed left-90  inset-0 z-0 h-full">
        <video
          ref={videoRef}
          src="/videos/output.mp4"
          muted
          playsInline
          preload="auto"
          className="w-[800px] h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
  <div className=" z-30 w-full max-w-8xl mx-auto text-center px-6 absolute top-0">
        <h1 className="title text-yellow-100 text-8xl md:text-8xl font-extrabold tracking-wide mb-10">
          COCKTAIL
        </h1>

      
      
      </div>
      <div className="absolute left-10 bottom-30 z-10">
         <p className="text-yellow-100 text-lg md:text-2xl font-light mb-6">
          cool. crisp. classic.
        </p>

        {/* Subtitle */}
        <p className="subtitles text-yellow-100 font-extrabold text-3xl md:text-5xl leading-snug mb-8">
          Sip the spirit <br /> of summer
        </p>
      </div>
      <div className="absolute right-10 bottom-40 w-[400px] flex-wrap z-10">
          <p className="subtitles text-yellow-100 font-light text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed">
          Every cocktail we serve is a reflection of our obsession with detail —
          from the first muddle to the final garnish. That care is what turns a
          simple drink into something truly memorable.
        </p>
      </div>

      {/* Floating Leaves */}
      <Image
        className="left-leaf absolute left-0 top-8 md:top-12 w-[200px] md:w-[300px] z-0"
        src="/images/hero-left-leaf.png"
        alt="left leaf"
        width={300}
        height={300}
      />
      <Image
        className="right-leaf absolute right-0 bottom-32 md:bottom-40 w-[150px] md:w-[200px] z-0"
        src="/images/hero-right-leaf.png"
        alt="right leaf"
        width={200}
        height={200}
      />
    </section>
  );
};

export default Hero;
