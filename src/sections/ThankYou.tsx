import { useRef } from "react";
import { Star } from "../components/Star";
import { MagneticButton } from "../components/MagneticButton";

export function ThankYou() {
  const starRef = useRef<HTMLDivElement>(null);

  return (
    <footer id="thankyou" className="relative overflow-hidden bg-(--color-ink) px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mb-14 flex flex-wrap justify-center gap-3 md:justify-start">
          {["internships", "data analysis", "AI & ML", "software development"].map((t) => (
            <span
              key={t}
              className="rounded-full border border-(--color-canvas)/25 px-4 py-1.5 font-body text-xs uppercase tracking-wide text-(--color-canvas)/70"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-col-reverse items-center gap-12 md:flex-row md:justify-between">
          <div className="reveal text-center md:text-left">
            <span className="stamp-rotate inline-block rounded-full border border-(--color-canvas)/40 px-5 py-2 font-body text-sm text-(--color-canvas)">
              for stopping by
            </span>
            <h2 className="font-display mt-4 text-6xl font-extrabold tracking-tight text-(--color-canvas) sm:text-7xl">
              THANK YOU
            </h2>
            <p className="mt-5 max-w-sm font-body text-(--color-canvas)/80">
              Looking for an enthusiastic learner for an internship or a project? I&apos;d love to hear from you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <MagneticButton
                href="mailto:myselfsubhamkumar@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-(--color-accent) px-6 py-3 font-body text-sm font-medium text-(--color-ink) transition hover:brightness-105 focus-visible:ring-2 focus-visible:ring-(--color-canvas) focus-visible:outline-none"
              >
                myselfsubhamkumar@gmail.com
              </MagneticButton>
              <MagneticButton
                href="tel:+919060381175"
                className="inline-flex items-center gap-2 rounded-full border border-(--color-canvas)/40 px-6 py-3 font-body text-sm text-(--color-canvas) transition hover:bg-(--color-canvas)/10 focus-visible:ring-2 focus-visible:ring-(--color-canvas) focus-visible:outline-none"
              >
                9060381175
              </MagneticButton>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-6 font-body text-sm text-(--color-canvas)/50 md:justify-start">
              <a
                href="https://www.linkedin.com/in/subham-kumar-814711399"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-(--color-canvas)"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-(--color-canvas)"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="relative h-40 w-40 shrink-0 sm:h-56 sm:w-56">
            <div
              ref={starRef}
              className="h-full w-full text-(--color-accent)"
            >
              <Star className="h-full w-full" />
            </div>
          </div>
        </div>
      </div>

      <p className="reveal mt-20 text-center font-body text-xs tracking-[0.2em] uppercase text-(--color-canvas)/50">
        Subham Kumar &middot; student portfolio &middot; {new Date().getFullYear()}
      </p>
    </footer>
  );
}
