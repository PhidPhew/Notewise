// เป็นลำดับเวลาจริงของวันหนึ่ง จึงใช้ "เวลา" แทนเลข 1 2 3 และต่อกับตัวอย่างโน้ตด้านบน (ส่งตอน 10:34)
const steps = [
  {
    time: "Once",
    title: "Connect your calendar",
    body: "Pick which meetings Notewise should join: internal syncs, client calls, or everything.",
  },
  {
    time: "10:00",
    title: "It joins the call",
    body: "Notewise shows up as \"Notewise notetaker\" and posts in the chat that it's recording. Anyone can remove it.",
  },
  {
    time: "10:32",
    title: "The call ends",
    body: "You close the tab. There's nothing to export, upload, or tidy up.",
  },
  {
    time: "10:34",
    title: "Notes arrive",
    body: "The summary lands in Slack or Notion, and each owner gets their tasks in a DM.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="max-w-2xl text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-4xl">
          Set it up once. After that, every meeting ends with notes.
        </h2>
        <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* เส้นเวลาแนวนอน (จอใหญ่) */}
          <span className="absolute left-0 right-0 top-[0.6rem] hidden h-px bg-rule lg:block" aria-hidden />
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="relative flex w-fit items-center gap-3 bg-paper pr-3">
                <span
                  className={`h-[1.2rem] w-[1.2rem] shrink-0 rounded-full border-[3px] ${
                    i === steps.length - 1 ? "border-ballpoint bg-highlighter" : "border-rule bg-sheet"
                  }`}
                  aria-hidden
                />
                <span className="tnum text-sm font-semibold text-ballpoint">{s.time}</span>
              </span>
              <h3 className="mt-4 text-lg font-bold tracking-tight">{s.title}</h3>
              <p className="mt-1.5 leading-relaxed text-pencil">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
