"use client";
import React, { useRef } from "react";
import { navLinks } from "../constants";
import Image from "next/image";
import logo from "../public/images/logo.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Nav = () => {
  const navRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: navRef.current,
        start: "bottom top",
        toggleActions: "play none none reverse",
      },
    });

    navTween.fromTo(
      navRef.current,
      { backgroundColor: "transparent", backdropFilter: "blur(0px)" },
      {
        backgroundColor: "rgba(0,0,5,0.6)",
        backdropFilter: "blur(10px)",
        duration: 1,
        ease: "power1.inOut",
      }
    );
  });

  return (
    <nav
      ref={navRef}
      className="flex justify-between items-center w-full h-[100px] text-white fixed top-0 left-0 z-50"
    >
      <a
        href="#home"
        className="flex justify-between items-center gap-3 ms-5"
      >
        <Image src={logo} alt="logo" width={35} height={35} />
        <p>Velvet Pour</p>
      </a>

      <ul className="flex gap-5 items-center me-5">
        {navLinks.map((link) => (
          <li key={link.id}>
            <a href={`#${link.id}`}>{link.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
