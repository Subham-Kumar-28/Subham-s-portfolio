const groups = [
  { title: "Programming", items: ["C", "C++ (fundamentals)"] },
  { title: "Data", items: ["Basic Data Analysis", "Data Management"] },
  {
    title: "AI & Generative AI",
    items: ["AI Fundamentals", "Machine Learning Fundamentals", "Prompt Engineering", "Meta-Prompting"],
  },
  { title: "Hardware", items: ["Arduino", "Basic IoT"] },
];

export function Style() {
  return (
    <section id="skills" className="relative bg-(--color-canvas) px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal flex flex-col items-center text-center">
          <span className="stamp-rotate font-display text-6xl font-extrabold text-(--color-ink) sm:text-8xl">
            &ldquo;skills&rdquo;
          </span>
          <p className="mt-4 font-body text-(--color-ink)/70">what I&apos;m learning and using right now</p>
        </div>
        <div className="reveal mt-14 grid gap-6 sm:grid-cols-2">
          {groups.map((g, i) => (
            <div key={g.title} className={`rounded-sm bg-white p-6 shadow-xl ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
              <h3 className="font-display text-xl font-extrabold text-(--color-ink)">{g.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <span key={t} className="rounded-full bg-(--color-accent-soft) px-4 py-1.5 font-body text-sm text-(--color-accent-deep)">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
