"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

// บทสนทนาในประชุม: hl = ประโยคที่ Notewise จะไฮไลต์ (ต้องตรงกับ action item ด้านล่าง)
type Line = { t: string; who: string; before?: string; hl?: string; after?: string };

const transcript: Line[] = [
  { t: "00:14", who: "Maya", before: "Quick one today. Where are we on the pricing page?" },
  { t: "00:21", who: "Dev", before: "Copy's done. Still waiting on screenshots." },
  { t: "00:29", who: "Priya", hl: "I can get those to you by Thursday." },
  { t: "00:36", who: "Maya", before: "Good. Legal also wanted to see the refund wording." },
  { t: "00:44", who: "Tom", hl: "I'll send it to them today", after: " and chase on Monday." },
  { t: "00:52", who: "Maya", before: "So we're still on for the 14th?" },
  { t: "00:55", who: "Dev", hl: "Yes, launch stays on the 14th." },
];

const items = [
  { kind: "task", text: "Send pricing screenshots to Dev", owner: "Priya", due: "Thu" },
  { kind: "task", text: "Share refund wording with legal", owner: "Tom", due: "Today" },
  { kind: "decision", text: "Launch date stays on the 14th", owner: "", due: "" },
];

// ลำดับเวลา (วินาที) ของ animation ชุดเดียวในหน้า
const LINE_START = 0.4;
const LINE_GAP = 0.32;
const HL_START = LINE_START + transcript.length * LINE_GAP + 0.3;
const HL_GAP = 0.45;
const CARD_AT = HL_START + 3 * HL_GAP + 0.2;
const POSTED_AT = CARD_AT + 1.4;

export default function Hero() {
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0); // เปลี่ยนค่า = เล่น demo ใหม่

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:pt-20">
      <div>
        <h1 className="text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
          Leave the call with the notes already written.
        </h1>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-pencil">
          Notewise joins your Zoom, Google Meet, and Teams calls, writes a
          one-page summary, and sends each action item to the person who owns
          it in Slack or Notion.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href="#pricing"
            className="rounded-lg bg-ballpoint px-6 py-3.5 font-semibold text-white hover:bg-ballpoint-deep"
          >
            Start free
          </a>
          <a
            href="#sample"
            className="font-medium underline decoration-rule decoration-2 underline-offset-[6px] hover:decoration-ballpoint"
          >
            See a sample summary
          </a>
        </div>
        <p className="mt-4 text-sm text-pencil">Free for 10 meetings a month. No credit card.</p>
      </div>

      <Stage key={run} reduce={!!reduce} onReplay={() => setRun((n) => n + 1)} />
    </section>
  );
}

function Stage({ reduce, onReplay }: { reduce: boolean; onReplay: () => void }) {
  // reduced motion: แสดงสถานะสุดท้ายทันที ไม่มีการเคลื่อนไหว
  const at = (s: number) => (reduce ? { duration: 0 } : { delay: s, duration: 0.35, ease: "easeOut" as const });
  let hlIndex = -1;

  return (
    <div className="relative min-w-0">
      {/* กระดาษโน้ตประชุม */}
      <div className="overflow-hidden rounded-xl border border-rule bg-sheet shadow-[0_1px_0_#dce3ee,0_18px_40px_-24px_rgba(35,64,194,0.35)] sm:mr-10">
        <div className="flex items-center justify-between border-b border-rule px-5 py-3 text-sm">
          <span className="flex items-center gap-3">
            <span className="flex -space-x-1.5" aria-hidden>
              {["M", "D", "P", "T"].map((i) => (
                <span key={i} className="grid h-6 w-6 place-items-center rounded-full border-2 border-sheet bg-rule text-[10px] font-bold text-graphite">
                  {i}
                </span>
              ))}
            </span>
            <span className="font-semibold">Q3 launch sync</span>
          </span>
          <span className="flex items-center gap-2 text-pencil">
            <span className="h-2 w-2 rounded-full bg-margin" aria-hidden />
            <span className="hidden sm:inline">Notewise is taking notes</span><span className="sm:hidden">Taking notes</span>
          </span>
        </div>
        <ol
          className="ruled px-4 pb-28 pt-0 text-[13.5px] leading-[var(--line)] sm:px-5 sm:pb-24 sm:text-[15px]"
          aria-label="Meeting transcript"
        >
          {transcript.map((l, i) => {
            if (l.hl) hlIndex += 1;
            const hlDelay = HL_START + hlIndex * HL_GAP;
            return (
              <motion.li
                key={l.t}
                className="grid grid-cols-[3.1rem_1fr] gap-x-2 sm:grid-cols-[3rem_3.75rem_1fr]"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={at(LINE_START + i * LINE_GAP)}
              >
                <span className="tnum hidden text-pencil sm:block">{l.t}</span>
                <span className="font-semibold">{l.who}</span>
                <span>
                  {l.before}
                  {l.hl && (
                    <motion.mark
                      className="hl bg-transparent text-graphite"
                      initial={reduce ? false : { backgroundSize: "0% 78%" }}
                      animate={{ backgroundSize: "100% 78%" }}
                      transition={reduce ? { duration: 0 } : { delay: hlDelay, duration: 0.5, ease: "easeInOut" }}
                    >
                      {l.hl}
                    </motion.mark>
                  )}
                  {l.after}
                </span>
              </motion.li>
            );
          })}
        </ol>
      </div>

      {/* การ์ดผลลัพธ์: ซ้อนมุมขวาล่างของกระดาษ */}
      <motion.div
        className="relative -mt-20 ml-6 rounded-xl border-2 border-ballpoint bg-sheet p-5 shadow-[0_20px_40px_-20px_rgba(36,38,45,0.35)] sm:ml-auto sm:max-w-[25rem]"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={at(CARD_AT)}
        aria-label="What Notewise sent after the call"
      >
        <p className="text-sm font-semibold text-ballpoint">From this call</p>
        <ul className="mt-3 space-y-3 text-[15px]">
          {items.map((it, i) => (
            <motion.li
              key={it.text}
              className="flex items-start gap-3"
              initial={reduce ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={at(CARD_AT + 0.25 + i * 0.3)}
            >
              {it.kind === "task" ? (
                <span className="mt-[3px] h-4 w-4 shrink-0 rounded border-[1.5px] border-pencil/60" aria-hidden />
              ) : (
                <span className="mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-highlighter text-[10px] font-bold" aria-hidden>
                  ✓
                </span>
              )}
              <span className="min-w-0 flex-1 leading-snug">
                {it.kind === "decision" && <span className="text-pencil">Decided: </span>}
                {it.text}
              </span>
              {it.owner && (
                <span className="shrink-0 text-sm text-pencil">
                  {it.owner}, <span className="tnum">{it.due}</span>
                </span>
              )}
            </motion.li>
          ))}
        </ul>
        <motion.div
          className="mt-4 flex items-center justify-between border-t border-rule pt-3 text-sm"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={at(POSTED_AT)}
        >
          <span className="text-pencil">
            Posted to <span className="font-semibold text-graphite">#launch-team</span> in Slack
          </span>
          {!reduce && (
            <button
              type="button"
              onClick={onReplay}
              className="-my-2 rounded px-2 py-2 text-pencil underline decoration-rule underline-offset-4 hover:text-graphite"
            >
              Replay
            </button>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
