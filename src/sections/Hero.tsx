import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "../components/Star";

gsap.registerPlugin(ScrollTrigger);

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 1, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export function Hero() {
  const starRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!starRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(starRef.current, {
        rotate: 360,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-(--color-accent) grain"
    >
      <div className="relative z-10 flex items-center gap-6 overflow-hidden border-b border-(--color-canvas)/20 bg-(--color-accent-deep)/40 py-2.5 font-body text-xs tracking-[0.3em] uppercase text-(--color-canvas)/80">
        <div className="flex shrink-0 animate-[marquee_22s_linear_infinite] gap-6 whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex shrink-0 gap-6">
              <span>artificial intelligence</span>
              <Star className="h-3 w-3 self-center" />
              <span>machine learning</span>
              <Star className="h-3 w-3 self-center" />
              <span>data analysis</span>
              <Star className="h-3 w-3 self-center" />
              <span>iot &amp; arduino</span>
              <Star className="h-3 w-3 self-center" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-6xl flex-col-reverse gap-10 px-6 pt-16 pb-16 md:flex-row md:items-center md:gap-4">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 flex-1 md:pl-4"
        >
          <motion.p
            variants={item}
            className="font-body text-sm tracking-[0.2em] uppercase text-(--color-canvas)/80"
          >
            Ranchi, Jharkhand &middot; student portfolio
          </motion.p>
          <motion.h2
            variants={item}
            className="font-display mt-6 text-4xl font-extrabold text-(--color-canvas) sm:text-5xl"
          >
            hi, I&apos;m
          </motion.h2>
          <motion.h1
            variants={item}
            className="font-display -mt-2 text-7xl font-extrabold tracking-tight text-(--color-canvas) sm:text-8xl md:text-9xl"
          >
            SUBHAM
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-6 max-w-sm font-body text-(--color-canvas)/80"
          >
            B.Sc. Artificial Intelligence &amp; Machine Learning student building practical skills in C/C++, data analysis and IoT.
          </motion.p>
          <motion.p
            variants={item}
            className="stamp-rotate mt-8 inline-block max-w-xs border border-(--color-canvas)/50 px-4 py-2 font-body text-sm text-(--color-canvas)"
          >
            * open to internships
          </motion.p>
          <motion.div variants={item} className="mt-6">
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full bg-(--color-accent-deep) px-6 py-3 font-body text-sm font-medium text-(--color-canvas) transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-(--color-canvas) focus-visible:outline-none"
            >
              Scroll to explore
              <span aria-hidden="true">&darr;</span>
            </a>
          </motion.div>
          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap gap-2"
          >
            {["C / C++", "data", "AI & ML"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-(--color-canvas)/30 px-4 py-1.5 font-body text-xs uppercase tracking-wide text-(--color-canvas)/80"
              >
                {t}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative flex-1"
        >
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-sm shadow-2xl md:max-w-md">
            <img src="/img/subham.jpg" alt="Portrait of Subham Kumar" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 font-body text-sm text-white">
              <p className="text-right font-medium">B.Sc. AI &amp; ML &middot; Marwari College, Ranchi</p>
            </div>
          </div>
          <div
            ref={starRef}
            className="absolute -bottom-6 -left-6 h-24 w-24 text-(--color-canvas) drop-shadow-lg sm:-bottom-8 sm:-left-10 sm:h-32 sm:w-32"
          >
            <Star className="h-full w-full" />
          </div>
          <span className="stamp-rotate absolute -top-4 right-2 rounded-full bg-(--color-canvas) px-4 py-1.5 font-body text-xs font-medium text-(--color-accent-deep) shadow-lg sm:right-6">
            year 01
          </span>
        </motion.div>
      </div>
    </section>
  );
}
