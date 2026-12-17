"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function LineDraw() {
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    if (!pathRef.current) return;
    const pathLength = pathRef.current.getTotalLength();
    pathRef.current.style.strokeDasharray = pathLength.toString();
    pathRef.current.style.strokeDashoffset = pathLength.toString();

    gsap.to(pathRef.current, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".spotlight",
        start: "-13%",
        end: "bottom bottom",
        scrub: true,
      },
    });
  }, []);

  return (
    <div className="font-sans overflow-x-hidden min-h-[600vh]">
      <div className="min-h-screen h-full w-full flex items-center justify-center">
        <h1 className="text-5xl font-bold text-center">
          Designed to keep information clear
        </h1>
      </div>
      <div className="spotlight min-h-[360vh] relative h-full w-full flex items-center justify-center">
        <div className="absolute top-[15svh] lg:top-[25svh] left-[50%] h-full w-[275%] z-[-1] lg:w-[110%] transform-[translateX(-50%)]">
          <svg
            width="229"
            height="416"
            viewBox="0 0 229 416"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            <rect width="229" height="416" fill="white" />
            <path
              ref={pathRef}
              d="M101.5 32C101.5 32 30.5 33.5 46.5 87C62.5 140.5 193 86.5 185 200.5C177 314.5 -15 223 46.5 181.5C108 140 148.5 314.5 94 356"
              stroke="#169EFF"
              strokeWidth="15"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
