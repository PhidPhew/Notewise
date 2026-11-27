export default function FinalCta() {
  return (
    <section className="bg-ballpoint text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-20 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="max-w-[18ch] text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
            Your next meeting is already on the calendar.
          </h2>
          <p className="mt-4 text-lg text-white/80">Connect it now and the notes will be waiting when it ends.</p>
        </div>
        <a
          href="#pricing"
          className="shrink-0 self-start rounded-lg bg-highlighter px-7 py-4 font-semibold text-graphite hover:brightness-95 md:self-auto"
        >
          Start free
        </a>
      </div>
    </section>
  );
}
