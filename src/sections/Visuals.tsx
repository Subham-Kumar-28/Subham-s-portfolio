import { useEffect, useRef, useState } from "react";

type Project = {
  kind: string;
  shortLabel: string;
  title: string;
  points: string[];
  tags: string[];
  rotate: number;
  video: string;
  poster: string;
  link?: string;
};

const projects: Project[] = [
  {
    kind: "Programming Project",
    shortLabel: "Student Record",
    title: "Student Record Management System",
    points: [
      "Designed a basic program concept for organizing and managing student information.",
      "Applied programming fundamentals and logical problem-solving.",
    ],
    tags: ["C / C++", "Logic"],
    video: "/student-demo.mp4",
    poster: "/student-poster.jpg",
    link: "https://studentmanagement877.netlify.app/",
    rotate: -2,
  },
  {
    kind: "IoT Project",
    shortLabel: "Arduino Light",
    title: "Arduino-Based Smart Light Control System",
    points: [
      "Developed a basic smart light control system using electronic components.",
      "Implemented a mechanism to control the light using sound detection.",
      "Worked with Arduino and basic IoT concepts to understand hardware-based automation.",
    ],
    tags: ["Arduino", "IoT", "Sensors"],
    video: "/arduino-demo.mp4",
    poster: "/arduino-poster.jpg",
    rotate: 2,
  },
  {
    kind: "Web Project",
    shortLabel: "QuizVerse",
    title: "QuizVerse — CS Quiz & Battle Arena",
    points: [
      "Built an interactive computer science quiz platform covering 14 subjects including C++, Python, DBMS, OS, and Algorithms.",
      "Implemented subject-wise practice with explanations, timed speed challenges, and streak tracking.",
      "Added multiplayer quiz rooms and a live global leaderboard to compete with friends.",
    ],
    tags: ["Web App", "React", "CS Quizzes", "Multiplayer"],
    video: "/quizverse-demo.mp4",
    poster: "/quizverse-poster.jpg",
    link: "https://quiz-verse-1228.netlify.app/",
    rotate: -2,
  },
  {
    kind: "Web Project",
    shortLabel: "MCR Notes Hub",
    title: "MCR Notes Hub — Marwari College Study Portal",
    points: [
      "Built a student-first learning portal for Marwari College, Ranchi with semester-wise notes, previous year papers, and practical files.",
      "Organized study resources by department and subject across AI & ML, CS, IT, BCA, and Arts streams.",
      "Included a notes explorer, faculty directory, campus showcase, and student contribution workflow.",
    ],
    tags: ["Web App", "React", "Firebase", "EdTech"],
    video: "/mcr-notes-demo.mp4",
    poster: "/mcr-notes-poster.jpg",
    link: "https://mcr-notes-hub.ai.studio/",
    rotate: 2,
  },
];

export function Visuals() {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const dragState = useRef<{ active: boolean; startX: number; scrollLeft: number }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const trackLeft = track.scrollLeft;
      let closest = 0;
      let minDist = Infinity;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const dist = Math.abs(card.offsetLeft - track.offsetLeft - trackLeft);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      setActiveIndex(closest);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCard = (idx: number) => {
    const track = trackRef.current;
    const card = cardRefs.current[idx];
    if (!track || !card) return;
    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: "smooth",
    });
    setActiveIndex(idx);
  };

  const step = (dir: number) => {
    const next = Math.max(0, Math.min(projects.length - 1, activeIndex + dir));
    scrollToCard(next);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("video, a, button")) return;
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: e.pageX,
      scrollLeft: track.scrollLeft,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    e.preventDefault();
    const walk = (e.pageX - dragState.current.startX) * 1.2;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = () => {
    dragState.current.active = false;
  };

  return (
    <section id="projects" className="relative bg-(--color-canvas) px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-lg">
            <h2 className="font-display text-4xl font-extrabold leading-tight text-(--color-ink) sm:text-5xl">
              projects.
              <br />
              ideas.
              <br />
              <span className="text-(--color-accent-deep)">built by hand.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold tracking-wider text-(--color-accent-deep) tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={activeIndex === 0}
              aria-label="Slide left to previous project"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-(--color-ink)/20 bg-white font-body text-lg text-(--color-ink) shadow-sm transition hover:bg-(--color-accent-deep) hover:text-(--color-canvas) disabled:cursor-not-allowed disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:outline-none"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={activeIndex === projects.length - 1}
              aria-label="Slide right to left to next project"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-(--color-accent-deep) font-body text-lg text-(--color-canvas) shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:outline-none"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          className="reveal relative mt-12 -mx-2 flex cursor-grab snap-x snap-mandatory gap-8 overflow-x-auto px-2 py-8 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-label="Project cards slider"
        >
          {projects.map((p, i) => (
            <div
              key={p.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="flex w-[86vw] shrink-0 snap-start flex-col rounded-sm bg-white p-8 shadow-lg sm:w-[460px] md:w-[510px]"
              style={{ transform: `rotate(${p.rotate}deg)` }}
            >
              <div>
                <span className="rounded-full bg-(--color-accent-deep) px-3 py-1 font-body text-xs uppercase tracking-wide text-(--color-canvas)">
                  {p.kind}
                </span>
              </div>
              <video
                className="mt-5 aspect-video w-full rounded-sm bg-black object-cover"
                src={p.video}
                poster={p.poster}
                controls
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`Demo of ${p.title}`}
              />
              <h3 className="font-display mt-5 text-2xl font-extrabold text-(--color-ink) sm:text-3xl">
                {p.title}
              </h3>
              <ul className="mt-4 flex-1 space-y-2 font-body text-sm text-(--color-ink)/75">
                {p.points.map((pt) => (
                  <li key={pt}>&mdash; {pt}</li>
                ))}
              </ul>
              {p.link && (
                <div>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-(--color-accent-deep) px-5 py-2.5 font-body text-sm font-medium text-(--color-canvas) transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:outline-none"
                  >
                    Open live project <span aria-hidden="true">&nearr;</span>
                  </a>
                </div>
              )}
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-(--color-accent-soft) px-3 py-1 font-body text-xs text-(--color-accent-deep)"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {projects.map((p, i) => {
              const active = i === activeIndex;
              return (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => scrollToCard(i)}
                  aria-current={active ? "true" : undefined}
                  className={`cursor-pointer rounded-full px-4 py-2 font-body text-xs font-medium transition focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:outline-none ${
                    active
                      ? "bg-(--color-accent-deep) text-(--color-canvas) shadow-sm"
                      : "bg-(--color-accent-soft)/80 text-(--color-accent-deep) hover:bg-(--color-accent-soft)"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} &middot; {p.shortLabel}
                </button>
              );
            })}
          </div>

          <p className="hidden font-body text-xs text-(--color-ink)/55 sm:block">
            Drag, swipe, or use arrows to slide cards right to left
          </p>
        </div>
      </div>
    </section>
  );
}
