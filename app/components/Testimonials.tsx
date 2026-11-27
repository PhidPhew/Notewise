// คำรีวิวสมมติ (footer บอกไว้ชัดว่าคน/บริษัท/คำพูดเป็นของสมมติ)
const small = [
  {
    quote: "People finish their action items more often when the reminder comes from Notewise instead of from me.",
    name: "Luis Ferreira",
    role: "Engineering Manager, Kitebase",
  },
  {
    quote: "I run six client calls a day. I stopped writing recaps by hand in the first week.",
    name: "Sam Whitlock",
    role: "Account Director, Morrow & Lane",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <figure className="max-w-4xl">
        <blockquote className="text-3xl font-semibold leading-[1.25] tracking-[-0.015em] sm:text-[2.6rem]">
          &ldquo;We used to spend the first ten minutes of every sync working out what we agreed last week. Now we
          open last week&apos;s Notewise page and start.&rdquo;
        </blockquote>
        <figcaption className="mt-6 text-pencil">
          <span className="font-semibold text-graphite">Hana Okafor</span>, Head of Operations, Brightwork
        </figcaption>
      </figure>

      <div className="mt-16 grid gap-10 border-t border-rule pt-10 md:grid-cols-2">
        {small.map((t) => (
          <figure key={t.name}>
            <blockquote className="text-lg leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-3 text-sm text-pencil">
              <span className="font-semibold text-graphite">{t.name}</span>, {t.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
