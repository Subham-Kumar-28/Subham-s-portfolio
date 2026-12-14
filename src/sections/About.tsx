const letters = [
  { ch: "a", rotate: -6, size: "text-6xl" },
  { ch: "b", rotate: 4, size: "text-7xl" },
  { ch: "o", rotate: -3, size: "text-6xl" },
  { ch: "u", rotate: 8, size: "text-8xl" },
  { ch: "t", rotate: -5, size: "text-6xl" },
];

const interests = ["Data Analytics", "Artificial Intelligence", "Machine Learning", "Software Development"];

export function About() {
  return (
    <section id="about" className="relative bg-(--color-canvas) px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-start">
        <div className="reveal">
          <span className="stamp-rotate inline-block rounded-full bg-(--color-accent-soft) px-5 py-2 font-body text-sm font-medium text-(--color-accent-deep)">
            hello!
          </span>
          <div className="mt-6 flex flex-wrap items-end gap-1 font-display font-extrabold text-(--color-ink)">
            {letters.map((l, i) => (
              <span key={i} className={`${l.size} leading-none`} style={{ transform: `rotate(${l.rotate}deg)` }}>
                {l.ch}
              </span>
            ))}
            <span className="mt-2 ml-4 text-4xl font-medium text-(--color-accent-deep)">me</span>
          </div>
          <p className="mt-8 max-w-md font-body text-lg leading-relaxed text-(--color-ink)/80">
            I&apos;m Subham Kumar, a first-year B.Sc. Artificial Intelligence and Machine Learning student with
            foundational knowledge of C/C++ programming, data analysis and basic IoT concepts.
          </p>
          <p className="mt-4 max-w-md font-body text-lg leading-relaxed text-(--color-ink)/80">
            I&apos;m looking to build practical technical skills through projects and internship opportunities, while
            continuously learning and contributing to a team.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {interests.map((fact) => (
              <span
                key={fact}
                className="rounded-full border border-(--color-ink)/15 bg-white px-4 py-2 font-body text-sm text-(--color-ink)/70 shadow-sm"
              >
                {fact}
              </span>
            ))}
          </div>
        </div>
        <div className="reveal flex flex-col items-center gap-6 md:items-end">
          <div className="w-full max-w-sm rotate-2 rounded-sm bg-white p-6 shadow-xl">
            <p className="font-display text-xl italic text-(--color-ink)">quick facts</p>
            <dl className="mt-4 space-y-3 font-body text-sm text-(--color-ink)/80">
              <div>
                <dt className="text-xs uppercase tracking-wide text-(--color-accent-deep)">location</dt>
                <dd>Ranchi, Jharkhand</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-(--color-accent-deep)">studying</dt>
                <dd>B.Sc. AI &amp; ML, Marwari College</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-(--color-accent-deep)">email</dt>
                <dd>myselfsubhamkumar@gmail.com</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-(--color-accent-deep)">phone</dt>
                <dd>9060381175</dd>
              </div>
            </dl>
          </div>
          <span className="stamp-rotate rounded-full bg-(--color-accent-soft) px-4 py-1.5 font-body text-xs uppercase tracking-wide text-(--color-accent-deep)">
            always learning
          </span>
        </div>
      </div>
    </section>
  );
}
