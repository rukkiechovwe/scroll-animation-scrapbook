"use client";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function Smoothscroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis();
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    // Define the update function so it can be properly removed
    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    // Add with (false, true) to prioritize Lenis and prevent forced reflows
    gsap.ticker.add(updateLenis, false, true);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateLenis); // Remove the specific function
    };
  }, []);

  return null;
}
