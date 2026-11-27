import Logo from "./Logo";

const links = ["Security", "Privacy", "Terms", "Status", "Contact"];

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-pencil md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-2 font-bold text-graphite">
          <Logo className="h-6 w-6" />
          Notewise
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <li key={l}>
              <a href="#" className="hover:text-graphite">
                {l}
              </a>
            </li>
          ))}
        </ul>
        {/* สำคัญ: บอกชัดว่าเป็นงานตัวอย่าง ไม่ใช่สินค้าจริง */}
        <p className="max-w-[46ch]">
          Notewise is a concept project designed and built by{" "}
          <a href="#" className="text-graphite underline underline-offset-4">
            Nannam
          </a>
          . It isn&apos;t a real product, and the companies, people, and quotes on this page are made up.
        </p>
      </div>
    </footer>
  );
}
