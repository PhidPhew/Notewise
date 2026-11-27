// บริษัทสมมติทั้งหมด แต่ละชื่อตั้งสไตล์ตัวอักษรต่างกัน ให้ดูเหมือนโลโก้จริงหลายแบรนด์
const logos = [
  { name: "Halden", cls: "font-extrabold tracking-[-0.04em]" },
  { name: "brightwork", cls: "font-medium lowercase tracking-tight" },
  { name: "OSTRA LABS", cls: "font-semibold text-[15px] tracking-[0.18em]" },
  { name: "Penfold", cls: "font-bold italic tracking-tight" },
  { name: "kitebase", cls: "font-black tracking-[-0.02em]" },
  { name: "Morrow & Lane", cls: "font-normal tracking-wide" },
];

export default function Logos() {
  return (
    <section aria-label="Teams using Notewise" className="border-y border-rule bg-sheet">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-9 lg:flex-row lg:items-center lg:gap-12">
        <p className="shrink-0 text-sm text-pencil lg:max-w-[14ch]">Teams that stopped writing recaps by hand</p>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-5 text-xl text-graphite/70 sm:grid-cols-3 lg:flex lg:flex-1 lg:justify-between">
          {logos.map((l) => (
            <li key={l.name} className={l.cls}>
              {l.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
