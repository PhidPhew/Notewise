const faqs = [
  {
    q: "Does everyone on the call know Notewise is there?",
    a: "Yes. It joins under its own name, posts a note in the meeting chat when it starts recording, and anyone in the call can remove it. On the Business plan, admins can require a spoken consent notice too.",
  },
  {
    q: "Is our meeting data used to train AI models?",
    a: "No. Recordings and transcripts are only used to write your notes. Audio is deleted after 30 days by default, and you can make that shorter.",
  },
  {
    q: "What happens when it gets an action item wrong?",
    a: "Edit it on the summary page. The change syncs to Slack and Notion, and the person it was wrongly assigned to gets a short note that it's been moved.",
  },
  {
    q: "Which languages does it understand?",
    a: "Notewise transcribes and writes summaries in 30 languages, including Thai, Japanese, and Spanish. A call can switch languages halfway through.",
  },
  {
    q: "Can I use it for meetings in person?",
    a: "Yes. Open the mobile app, put your phone on the table, and tap Record. The notes arrive the same way.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="mx-auto grid max-w-6xl gap-10 px-5 py-24 lg:grid-cols-[0.8fr_1.2fr]">
      <h2 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-5xl">Questions people ask first</h2>
      <div className="divide-y divide-rule border-y border-rule">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="mt-1 text-xl leading-none text-ballpoint transition-transform group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="mt-3 max-w-[62ch] leading-relaxed text-pencil">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
