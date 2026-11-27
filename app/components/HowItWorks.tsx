// เป็นลำดับขั้นจริง (ต้องทำตามลำดับ) จึงใช้ตัวเลขได้
const steps = [
  {
    title: "Connect your calendar",
    body: "Pick which meetings Notewise should join. Internal syncs only, client calls too, or everything.",
  },
  {
    title: "It joins the call",
    body: "Notewise shows up as \"Notewise notetaker\" and posts in the chat that it's recording. Anyone can remove it.",
  },
  {
    title: "Notes arrive",
    body: "Within two minutes of the call ending, the summary is in Slack, Notion, or your inbox.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
          Set it up once. It shows up to every meeting after that.
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-graphite pt-5">
              <span className="tnum text-sm font-semibold text-ballpoint">Step {i + 1}</span>
              <h3 className="mt-2 text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-pencil">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
