const tools = [
  { title: "Programming tools", items: ["Code::Blocks", "Visual Studio Code", "Online C compiler"] },
  { title: "AI & productivity", items: ["ChatGPT", "Google Gemini", "Google AI Studio", "Blackbox AI", "Canva"] },
];

const soft = ["Communication", "Problem-Solving", "Adaptability", "Teamwork", "Quick Learner", "Continuous Learning"];

export function Process() {
  return (
    <section id="tools" className="relative bg-(--color-accent) px-6 py-24 grain">
      <div className="mx-auto max-w-6xl">
        <div className="reveal grid gap-10 md:grid-cols-2 md:items-start">
          <div className="max-w-lg">
            <span className="stamp-rotate inline-block rounded-full bg-(--color-canvas) px-5 py-2 font-body text-sm font-medium text-(--color-accent-deep)">
              my toolkit
            </span>
            <h2 className="font-display mt-4 text-5xl font-extrabold tracking-tight text-(--color-canvas) sm:text-6xl">
              tools &amp; soft skills
            </h2>
            <p className="mt-5 font-body text-(--color-canvas)/85">
              The editors, assistants and habits I use to turn an idea into working code.
            </p>
          </div>
          <div className="rotate-1 rounded-sm border border-(--color-canvas)/30 bg-(--color-canvas)/10 p-6 font-body text-(--color-canvas)/85 backdrop-blur-sm">
            <p className="font-display text-lg italic">soft skills</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {soft.map((s) => (
                <span key={s} className="rounded-full border border-(--color-canvas)/40 px-4 py-1.5 text-sm">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="reveal mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {tools.map((t, i) => (
            <div key={t.title} className={`${i ? "-rotate-1" : "rotate-1"} rounded-sm bg-(--color-canvas) p-6 shadow-2xl`}>
              <h3 className="font-display text-xl font-extrabold text-(--color-ink)">{t.title}</h3>
              <ul className="mt-4 space-y-2 font-body text-sm text-(--color-ink)/75">
                {t.items.map((x) => (
                  <li key={x}>&mdash; {x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
