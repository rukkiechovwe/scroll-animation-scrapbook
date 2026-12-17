"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function StackedCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    sections.forEach((section, index) => {
      const contaner = section.querySelector(".section-container");
      gsap.to(contaner, {
        rotation: 0,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "top 20%",
          scrub: true,
        },
      });

      if (index === sections.length - 1) return;

      ScrollTrigger.create({
        trigger: section,
        start: "bottom bottom",
        end: "bottom top",
        pin: true,
        pinSpacing: false,
      });
    });
  }, []);
  return (
    <>
      <main ref={containerRef}>
        <section className="h-[100svh] min-h-[100svh] relative w-full overflow-hidden">
          <div className="section-container relative w-full h-full p-[2rem] flex will-change-transform origin-bottom-left transform-[rotate(30deg)] bg-[#213C51] text-white">
            <div className="col flex flex-col gap-4 justify-between">
              <h1 className="uppercase text-[clamp(3rem,10vw,15rem)] font-bold tracking-tight">
                SECTION ONE
              </h1>
              <p className="text-2xl tracking-tight">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia
                voluptas sit aspernatur aut odit aut fugit, sed quia
                consequuntur magni dolores eos qui ratione voluptatem sequi
                nesciunt.
              </p>
            </div>
          </div>
        </section>
        <section className="h-[100svh] min-h-[100svh] relative w-full overflow-hidden">
          <div className="section-container  relative w-full h-full p-[2rem] flex will-change-transform origin-bottom-left transform-[rotate(30deg)] bg-[#6594B1] text-white">
            <div className="col flex flex-col gap-4 justify-between">
              <h1 className="uppercase text-[clamp(3rem,10vw,15rem)] font-bold tracking-tight">
                SECTION TWO
              </h1>
              <p className="text-2xl tracking-tight">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia
                voluptas sit aspernatur aut odit aut fugit, sed quia
                consequuntur magni dolores eos qui ratione voluptatem sequi
                nesciunt.
              </p>
            </div>
          </div>
        </section>
        <section className="h-[100svh] min-h-[100svh] relative w-full overflow-hidden">
          <div className="section-container  relative w-full h-full p-[2rem] flex will-change-transform origin-bottom-left transform-[rotate(30deg)] bg-[#F5FBE6]">
            <div className="col flex flex-col gap-4 justify-between">
              <h1 className="uppercase text-[clamp(3rem,10vw,15rem)] font-bold tracking-tight">
                SECTION THREE
              </h1>
              <p className="text-2xl tracking-tight">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia
                voluptas sit aspernatur aut odit aut fugit, sed quia
                consequuntur magni dolores eos qui ratione voluptatem sequi
                nesciunt.
              </p>
            </div>
          </div>
        </section>
        <section className="h-[200svh] min-h-[100svh] relative w-full overflow-hidden">
          <div className="section-container  relative w-full h-full p-[2rem] flex will-change-transform origin-bottom-left transform-[rotate(30deg)] bg-[#DDAED3] text-white">
            <div className="col flex flex-col gap-4 justify-between">
              <h1 className="uppercase text-[clamp(3rem,10vw,15rem)] font-bold tracking-tight">
                SECTION FOUR
              </h1>
              <p className="text-2xl tracking-tight">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia
                voluptas sit aspernatur aut odit aut fugit, sed quia
                consequuntur magni dolores eos qui ratione voluptatem sequi
                nesciunt.
              </p>
            </div>
          </div>
        </section>
        <section className="h-[100svh] min-h-[100svh] relative w-full overflow-hidden">
          <div className="section-container relative w-full h-full p-[2rem] flex will-change-transform origin-bottom-left transform-[rotate(30deg)] bg-[#ACBAC4]">
            <div className="col flex flex-col gap-4 justify-between">
              <h1 className="uppercase text-[clamp(3rem,10vw,15rem)] font-bold tracking-tight">
                SECTION FIVE
              </h1>
              <p className="text-2xl tracking-tight">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia
                voluptas sit aspernatur aut odit aut fugit, sed quia
                consequuntur magni dolores eos qui ratione voluptatem sequi
                nesciunt.
              </p>
            </div>
          </div>
        </section>
        <section className="h-[100svh] min-h-[100svh] relative w-full overflow-hidden">
          <div className="section-container relative w-full h-full p-[2rem] flex will-change-transform origin-bottom-left transform-[rotate(30deg)] bg-[#EEEEEE]">
            <div className="col flex flex-col gap-4 justify-between">
              <h1 className="uppercase text-[clamp(3rem,10vw,15rem)] font-bold tracking-tight">
                SECTION SIX
              </h1>
              <p className="text-2xl tracking-tight">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia
                voluptas sit aspernatur aut odit aut fugit, sed quia
                consequuntur magni dolores eos qui ratione voluptatem sequi
                nesciunt.
              </p>
            </div>
          </div>
        </section>
        <footer className="h-[100svh] relative w-full bg-black text-white flex items-center justify-center">
          <h1 className="uppercase text-[clamp(3rem,10vw,15rem)] font-bold tracking-tight">
            Footer
          </h1>
        </footer>
      </main>
    </>
  );
}
