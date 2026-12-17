"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import styles from "./tunnelSlide.module.css";

gsap.registerPlugin(ScrollTrigger);

const CONFIG = {
  totalImages: 12,
  scrollSpeed: 2,
  layerGap: 2500,
  lerp: 0.07,
};

export default function ImageTunnel() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const totalLayerCount = CONFIG.totalImages; // no looping, one image per layer
    const visibleDepth = 2 * CONFIG.layerGap; // at most 3 images visible at once
    const exitPoint = 1500;
    const initialScroll = 750;
    const maxScroll = (totalLayerCount - 1) * CONFIG.layerGap + exitPoint;

    const spotlightEl = spotlightRef.current;

    const tunnelEl = document.createElement("div");
    tunnelEl.classList.add(styles.tunnel);
    spotlightEl?.appendChild(tunnelEl);

    type Layer = {
      el: HTMLDivElement;
      baseZ: number;
      imageNumber: number;
      currentOverlay: number;
    };
    const layerData: Layer[] = [];

    for (let i = 0; i < totalLayerCount; i++) {
      const layerEl = document.createElement("div");
      layerEl.classList.add(styles.layer);

      const imageNumber = i + 1;

      const isLeft = i % 2 === 0;
      const itemX = isLeft ? -520 : 120;
      const itemY = -270;

      const itemEl = document.createElement("div");
      itemEl.classList.add(styles.item);
      itemEl.style.left = `${itemX}px`;
      itemEl.style.top = `${itemY}px`;

      const imageEl = document.createElement("img");
      imageEl.src = `/images/image-slider/${imageNumber}.webp`;
      imageEl.alt = `Image ${imageNumber}`;
      itemEl.appendChild(imageEl);

      const overlayEl = document.createElement("div");
      overlayEl.classList.add(styles.itemOverlay);
      itemEl.appendChild(overlayEl);

      layerEl.appendChild(itemEl);
      tunnelEl.appendChild(layerEl);
      layerData.push({
        el: layerEl,
        baseZ: -i * CONFIG.layerGap,
        imageNumber,
        currentOverlay: 1,
      });
    }

    let targetScroll = initialScroll;
    let currentScroll = initialScroll;
    let currentBgImage: number | null = null;
    let isFading = false;

    const handleWheel = (e: WheelEvent) => {
      targetScroll = Math.max(
        initialScroll,
        Math.min(maxScroll, targetScroll + e.deltaY * CONFIG.scrollSpeed),
      );
    };

    window.addEventListener("wheel", handleWheel);

    // Overlay only on images not yet fully visible (further away / smaller)
    function calculateOverlay(z: number) {
      if (z > exitPoint) return 1; // past camera — hide
      if (z >= 0) return 0; // at or near camera — fully visible, no overlay
      if (z > -visibleDepth) {
        const progress = Math.abs(z) / visibleDepth;
        return progress * progress; // darker the further away
      }
      return 1; // too deep — hide
    }

    function updateBackground(imageNumber: number) {
      if (!bgRef.current || isFading) return;
      isFading = true;
      const bgEl = bgRef.current;
      bgEl.style.opacity = "0";
      setTimeout(() => {
        bgEl.style.backgroundImage = `url(/images/image-slider/${imageNumber}.webp)`;
        bgEl.style.opacity = "0.45";
        isFading = false;
      }, 300);
    }

    const tickerCallback = () => {
      currentScroll += (targetScroll - currentScroll) * CONFIG.lerp;

      let mostVisibleLayer = null as Layer | null;
      let lowestOverlay = 1;

      layerData.forEach((layer) => {
        const z = layer.baseZ + currentScroll;
        const overlay = calculateOverlay(z);
        layer.currentOverlay = overlay;

        gsap.set(layer.el, {
          z,
          "--overlay": Math.min(1, Math.max(0, overlay)),
          visibility: overlay >= 1 ? "hidden" : "visible",
        });

        if (overlay < lowestOverlay) {
          lowestOverlay = overlay;
          mostVisibleLayer = layer;
        }
      });

      // Update blurred background to match most visible image
      if (mostVisibleLayer && mostVisibleLayer.imageNumber !== currentBgImage) {
        currentBgImage = mostVisibleLayer.imageNumber;
        updateBackground(currentBgImage);
      }

      // Update scroll percentage
      if (percentRef.current) {
        const percent = Math.round(
          ((currentScroll - initialScroll) / (maxScroll - initialScroll)) * 100,
        );
        percentRef.current.textContent = `${Math.max(0, Math.min(100, percent))}%`;
      }
    };

    gsap.ticker.add(tickerCallback);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      gsap.ticker.remove(tickerCallback);
      if (spotlightEl?.contains(tunnelEl)) {
        spotlightEl?.removeChild(tunnelEl);
      }
    };
  }, []);

  return (
    <>
      <main
        ref={spotlightRef}
        className="fixed h-screen w-full bg-black overflow-hidden perspective-[1000px]"
      >
        <div
          ref={bgRef}
          className="absolute inset-[-40px] bg-cover bg-no-repeat bg-center opacity-0 z-0 pointer-events-none blur-[60px] transition-opacity duration-300"
        />
        <div className="absolute bottom-[2.5rem] right-[5%] translate-x-[-50%] z-10 text-[rgba(255, 255, 255, 0.7)] text-xs flex items-center gap-2">
          <span>SCROLL↓</span>
          <span ref={percentRef}>0%</span>
        </div>
      </main>
    </>
  );
}
