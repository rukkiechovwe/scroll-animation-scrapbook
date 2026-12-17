import { entries, pad, type Entry } from "@/shared/entries";
import styles from "./scrapbook.module.css";

function Preview({ slug }: { slug: string }) {
  switch (slug) {
    case "line-draw":
      return (
        <svg viewBox="0 0 200 150" className={styles.pvLine} aria-hidden>
          <path
            d="M20 120 C 50 20, 80 20, 100 75 S 150 130, 180 30"
            pathLength={1}
          />
        </svg>
      );
    case "window-seat":
      return (
        <div className={styles.pvWindow} aria-hidden>
          <div
            className={styles.pvSky}
            style={{ backgroundImage: "url(/images/cloud.jpg)" }}
          />
          <div
            className={styles.pvFrame}
            style={{
              backgroundImage: "url(/images/airplane-window.png)",
            }}
          />
        </div>
      );
    case "stacked-cards":
      return (
        <div className={styles.pvStack} aria-hidden>
          {["#213C51", "#6594B1", "#DDAED3"].map((c, i) => (
            <span
              key={c}
              style={{ background: c, animationDelay: `${i * 0.9}s` }}
            />
          ))}
        </div>
      );
    case "image-tunnel":
      return (
        <div className={styles.pvTunnel} aria-hidden>
          {[1, 2, 3, 4].map((n, i) => (
            <span
              key={n}
              style={{
                backgroundImage: `url(/images/image-slider/${n}.webp)`,
                animationDelay: `${i * -1}s`,
                left: i % 2 ? "56%" : "14%",
              }}
            />
          ))}
        </div>
      );
    default:
      return null;
  }
}

function Card({ entry, i }: { entry: Entry; i: number }) {
  return (
    <a
      href={`/${entry.slug}`}
      className={styles.card}
      style={
        {
          "--tilt": `${[-2.2, 1.6, -1.1, 2.4][i % 4]}deg`,
          "--tape": entry.tape,
        } as React.CSSProperties
      }
    >
      <span className={styles.tape} aria-hidden />
      <div className={styles.preview}>
        <Preview slug={entry.slug} />
      </div>
      <div className={styles.meta}>
        <span className={styles.day}>No. {pad(i + 1)}</span>
        <h2 className={styles.title}>{entry.title}</h2>
        <p className={styles.note}>{entry.note}</p>
        <ul className={styles.tools}>
          {entry.tools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </a>
  );
}

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={44} height={44} />
          <span>scrapbook</span>
        </div>
        <p className={styles.kicker}>a collection of scroll experiments</p>
        <h1 className={styles.heading}>
          Scroll <em>animation</em> scrapbook
        </h1>
        <p className={styles.intro}>
          Small scroll animations built with GSAP, ScrollTrigger and Lenis.
          Pick one and scroll.
        </p>
      </header>

      <section className={styles.grid}>
        {entries.map((entry, i) => (
          <Card key={entry.slug} entry={entry} i={i} />
        ))}
        <div className={styles.empty} aria-hidden>
          <span>No. {pad(entries.length + 1)}</span>
          <span className={styles.emptyNote}>coming soon…</span>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Next.js · GSAP · Lenis</span>
        <span>{entries.length} animations so far</span>
      </footer>
    </main>
  );
}
