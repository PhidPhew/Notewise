const plans = [
  {
    name: "Free",
    price: "$0",
    per: "",
    blurb: "For trying it on your own calls.",
    features: ["10 meetings a month", "Summaries and action items", "Notes by email", "30 days of history"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Team",
    price: "$12",
    per: "per user / month",
    blurb: "For teams that meet every day.",
    features: [
      "Unlimited meetings",
      "Slack, Notion, Linear and HubSpot",
      "Search across every meeting",
      "Your own summary templates",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Business",
    price: "$24",
    per: "per user / month",
    blurb: "For companies with security reviews.",
    features: [
      "Everything in Team",
      "SSO and SCIM",
      "Choose US or EU data storage",
      "Admin rules for recording consent",
      "Priority support",
    ],
    cta: "Talk to sales",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-rule bg-sheet">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-5xl">Pricing</h2>
        <p className="mt-4 text-lg text-pencil">Start free. Upgrade when the whole team wants it.</p>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`rounded-xl p-7 ${
                p.featured ? "border-2 border-ballpoint bg-sheet lg:-mt-4 lg:pb-10" : "border border-rule bg-paper"
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-xl font-bold">{p.name}</h3>
                {p.featured && <span className="text-sm font-semibold text-ballpoint">Most teams pick this</span>}
              </div>
              <p className="mt-1 text-pencil">{p.blurb}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="tnum text-5xl font-extrabold tracking-tight">{p.price}</span>
                <span className="text-sm text-pencil">{p.per}</span>
              </p>
              <a
                href="#"
                className={`mt-6 block rounded-lg px-5 py-3 text-center font-semibold ${
                  p.featured
                    ? "bg-ballpoint text-white hover:bg-ballpoint-deep"
                    : "border border-graphite/25 hover:border-graphite"
                }`}
              >
                {p.cta}
              </a>
              <ul className="mt-7 space-y-2.5 text-[15px]">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0 text-ballpoint" aria-hidden>
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
