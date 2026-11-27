import type { ReactNode } from "react";

// หน้าสรุปประชุมฉบับเต็ม + โน้ตข้างกระดาษอธิบายว่าแต่ละส่วนช่วยอะไร
// โครง: grid 2 คอลัมน์ ทุกแถวคือ [ส่วนของเอกสาร | โน้ตอธิบาย] เพื่อให้โน้ตตรงกับส่วนที่พูดถึงเสมอ

function Row({ children, note, first, last }: { children: ReactNode; note?: string; first?: boolean; last?: boolean }) {
  return (
    <>
      <div
        className={`border-x border-rule bg-sheet px-6 sm:px-10 ${first ? "rounded-t-xl border-t pt-8" : "pt-7"} ${
          last ? "rounded-b-xl border-b pb-9" : "pb-1"
        }`}
      >
        {children}
        {note && (
          <p className="mt-4 border-l-2 border-ballpoint pl-3 text-sm leading-relaxed text-pencil lg:hidden">{note}</p>
        )}
      </div>
      <div className="hidden lg:block">
        {note && (
          <p className="relative mt-9 pl-8 text-[15px] leading-relaxed text-pencil before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-5 before:bg-ballpoint">
            {note}
          </p>
        )}
      </div>
    </>
  );
}

function Stamp({ t }: { t: string }) {
  return (
    <a href="#sample" className="tnum shrink-0 text-sm text-ballpoint underline decoration-ballpoint/30 underline-offset-4 hover:decoration-ballpoint">
      {t}
    </a>
  );
}

const tasks = [
  { text: "Send new pricing screenshots to Dev", owner: "Priya", due: "Thu 4 Sep", t: "00:29" },
  { text: "Share refund wording with legal", owner: "Tom", due: "Today", t: "00:44" },
  { text: "Chase legal if there's no reply", owner: "Tom", due: "Mon 8 Sep", t: "00:44" },
  { text: "Draft the press email", owner: "", due: "", t: "18:02" },
];

export default function Sample() {
  return (
    <section id="sample" className="mx-auto max-w-6xl px-5 py-24">
      <div className="max-w-2xl">
        <h2 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
          One page after every call. Not a transcript.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-pencil">
          This is the page Maya&apos;s team got two minutes after the call in the demo above.
        </p>
      </div>

      <div className="mt-14 grid gap-x-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <Row first>
          <h3 className="text-2xl font-bold tracking-tight">Q3 launch sync</h3>
          <p className="mt-1 text-sm text-pencil">Tuesday 2 September, 32 minutes, with Maya, Dev, Priya and Tom</p>
          <p className="mt-1 text-sm text-pencil">
            Sent to <span className="font-semibold text-graphite">#launch-team</span> at <span className="tnum">10:34</span>, two minutes after the call
          </p>
        </Row>

        <Row note="Written in plain sentences, so anyone who missed the call can catch up in a minute.">
          <h4 className="font-semibold">Summary</h4>
          <p className="mt-2 max-w-[62ch] leading-relaxed">
            The pricing page copy is finished and is waiting on new screenshots. Legal still has to approve the
            refund wording, which Tom is sending today. The team kept the launch on the 14th and agreed to hold
            the press email until the pricing page is live.
          </p>
        </Row>

        <Row>
          <h4 className="font-semibold">Decisions</h4>
          <ul className="mt-2 space-y-1.5 leading-relaxed">
            <li className="flex justify-between gap-4">
              <span>Launch stays on Sunday 14 September.</span>
              <Stamp t="00:55" />
            </li>
            <li className="flex justify-between gap-4">
              <span>The press email goes out after the pricing page is live, not before.</span>
              <Stamp t="21:37" />
            </li>
          </ul>
        </Row>

        <Row note="Every action item gets an owner and a date. If nobody claims one, Notewise asks in the Slack thread.">
          <h4 className="font-semibold">Action items</h4>
          <ul className="mt-2 divide-y divide-rule">
            {tasks.map((task) => (
              <li key={task.text} className="flex items-baseline gap-x-4 py-2.5">
                <span className="mt-[3px] h-4 w-4 shrink-0 self-start rounded border-[1.5px] border-pencil/60" aria-hidden />
                <span className="min-w-0 flex-1">
                  {task.text}
                  <span className="block text-sm text-pencil sm:hidden">
                    {task.owner ? `${task.owner}, ${task.due}` : <span className="hl">No owner yet. Asked in #launch-team</span>}
                  </span>
                </span>
                <span className="hidden text-sm text-pencil sm:inline">
                  {task.owner ? `${task.owner}, ${task.due}` : <span className="hl">No owner yet. Asked in #launch-team</span>}
                </span>
                <Stamp t={task.t} />
              </li>
            ))}
          </ul>
        </Row>

        <Row last note="Click any timestamp to hear that part of the call.">
          <h4 className="font-semibold">Open questions</h4>
          <ul className="mt-2 space-y-1.5 leading-relaxed">
            <li className="flex justify-between gap-4">
              <span>Show annual pricing at launch, or add it a week later?</span>
              <Stamp t="23:40" />
            </li>
          </ul>
        </Row>
      </div>
    </section>
  );
}
