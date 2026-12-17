"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function WindowSeat() {
  const windowContainerRef = useRef<HTMLDivElement | null>(null);
  const skyContainerRef = useRef<HTMLDivElement | null>(null);
  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const heroHeaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      !skyContainerRef.current ||
      !windowContainerRef.current ||
      !heroCopyRef.current ||
      !heroHeaderRef.current
    )
      return;

    const skyContainerHeight = skyContainerRef.current.offsetHeight;
    const viewportHeight = window.innerHeight;
    const skyMoveDistance = skyContainerHeight - viewportHeight;

    gsap.set(heroCopyRef.current, { yPercent: 100 });

    ScrollTrigger.create({
      trigger: ".hero",
      start: "top top",
      end: `+=${window.innerHeight * 3}px`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;

        let windowScale;
        if (progress <= 0.5) {
          windowScale = 1 + (progress / 0.5) * 3;
        } else {
          windowScale = 4;
        }

        gsap.set(windowContainerRef.current, { scale: windowScale });
        gsap.set(heroHeaderRef.current, {
          scale: windowScale,
          z: progress * 500,
        });

        gsap.set(skyContainerRef.current, { y: -progress * skyMoveDistance });

        let heroCopyY;
        if (progress <= 0.66) {
          heroCopyY = 100;
        } else if (progress >= 1) {
          heroCopyY = 0;
        } else {
          heroCopyY = 100 * (1 - (progress - 0.66) / 0.34);
        }

        gsap.set(heroCopyRef.current, { yPercent: heroCopyY });
      },
    });
  }, []);

  return (
    <>
      <section className="hero relative w-full h-[100svh] overflow-hidden perspective-[1000px]">
        <div
          ref={skyContainerRef}
          className="absolute top-0 left-0 w-full will-change-transform h-[350svh]"
        >
          <Image src="/images/cloud.jpg" alt="" width={500} height={1000} />
        </div>
        <div
          ref={heroCopyRef}
          className="absolute top-0 left-0 w-full will-change-transform h-[100svh] flex items-center justify-center"
        >
          <h1 className="text-[3rem] lg:text-[clamp(5rem,6vw,7rem)] font-medium leading-[0.8] text-white w-[85%]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem
            inventore nesciunt optio doloribus ipsam odio in aut veritatis
            distinctio qui ab sapiente, quaerat vel minima. Ratione provident
            vitae nobis cupiditate!
          </h1>
        </div>

        <div
          ref={windowContainerRef}
          className="absolute top-0 left-0 w-full will-change-transform h-[100svh]"
        >
          <Image
            src="/images/airplane-window.png"
            alt=""
            width={533}
            height={377}
          />
        </div>

        <div
          ref={heroHeaderRef}
          className="absolute top-0 left-0 w-full will-change-transform h-[100svh] p-[2rem] flex items-end transform-3d"
        >
          <p className="text-[1.125rem] lg:text-[1.35rem] w-1/2 text-white">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem
            inventore nesciunt optio doloribus ipsam odio in aut veritatis
            distinctio qui ab sapiente, quaerat vel minima. Ratione provident
            vitae nobis cupiditate!
          </p>
        </div>
      </section>
      <section className="outro relative w-full h-[100svh] overflow-hidden flex justify-center items-center w-full p-[2rem]">
        <h1 className="text-[3rem] lg:text-[clamp(5rem,6vw,7rem)] font-medium leading-[0.8] text-center">
          End of View
        </h1>
      </section>
    </>
  );
}
