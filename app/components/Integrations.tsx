const tools = [
  { name: "Slack", does: "Posts the summary in the channel and sends each owner their tasks in a DM." },
  { name: "Notion", does: "Adds a page to your meetings database, with action items as checkboxes." },
  { name: "Linear", does: "Turns action items about bugs or features into issues, linked back to the call." },
  { name: "HubSpot", does: "Logs sales calls on the right deal, with the next steps filled in." },
  { name: "Email", does: "Sends a plain summary to anyone who isn't on Slack." },
];

export default function Integrations() {
  return (
    <section className="bg-sheet">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
            Notes go where your team already looks.
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-pencil">
            Nobody has to open another app to find out what they owe after a meeting.
          </p>
        </div>
        <dl className="divide-y divide-rule border-y border-rule">
          {tools.map((t) => (
            <div key={t.name} className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="font-bold">{t.name}</dt>
              <dd className="leading-relaxed text-pencil">{t.does}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
