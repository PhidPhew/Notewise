import Logo from "./Logo";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule/80 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <Logo className="h-7 w-7" />
          Notewise
        </a>
        <ul className="hidden items-center gap-8 text-[15px] text-pencil md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-graphite">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-5 text-[15px]">
          <a href="#" className="hidden text-pencil hover:text-graphite sm:inline">
            Log in
          </a>
          <a
            href="#pricing"
            className="rounded-lg bg-ballpoint px-4 py-2 font-semibold text-white hover:bg-ballpoint-deep"
          >
            Start free
          </a>
        </div>
      </nav>
    </header>
  );
}
