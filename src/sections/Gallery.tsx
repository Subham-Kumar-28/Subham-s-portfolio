const items = [
  { tag: "pursuing", title: "B.Sc. Artificial Intelligence & Machine Learning", sub: "Marwari College, Ranchi", note: "Currently pursuing", big: true },
  { tag: "2025", title: "Class XII", sub: "JAC Board", note: "377 / 500 · 75.4%" },
  { tag: "2023", title: "Class X", sub: "JAC Board", note: "350 / 500 · 70.0%" },
  { tag: "2026", title: "Data Analysis Intern", sub: "North Star", note: "Exposure to data analysis concepts and data-driven problem-solving." },
  { tag: "2026", title: "What I learned", sub: "Internship takeaway", note: "How data can be organized and interpreted to support decisions." },
];

export function Gallery() {
  return (
    <section id="education" className="relative bg-(--color-canvas) px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="stamp-rotate inline-block rounded-full bg-(--color-accent-deep) px-5 py-2 font-body text-sm font-medium text-(--color-canvas)">
              where i&apos;ve learned
            </span>
            <h2 className="font-display mt-4 text-5xl font-extrabold tracking-tight text-(--color-ink) sm:text-7xl">
              EDUCATION &amp; INTERNSHIP
            </h2>
          </div>
          <blockquote className="rounded-sm border border-(--color-ink)/15 bg-(--color-accent-soft)/60 p-6 font-display text-xl italic text-(--color-ink) sm:text-2xl">
            &ldquo;Continuously learning and contributing to a team.&rdquo;
          </blockquote>
        </div>

        <div className="reveal mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <div
              key={p.title}
              className={`rounded-sm bg-white p-6 shadow-lg ${p.big ? "lg:col-span-2" : ""} ${i % 2 ? "rotate-1" : "-rotate-1"}`}
            >
              <span className="rounded-full bg-(--color-accent-soft) px-3 py-1 font-body text-xs uppercase tracking-wide text-(--color-accent-deep)">
                {p.tag}
              </span>
              <h3 className="font-display mt-4 text-2xl font-extrabold text-(--color-ink)">{p.title}</h3>
              <p className="mt-1 font-body text-sm text-(--color-accent-deep)">{p.sub}</p>
              <p className="mt-3 font-body text-sm text-(--color-ink)/75">{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
