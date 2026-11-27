// โลโก้: แผ่นโน้ตที่มีเส้นไฮไลต์พาดบรรทัดกลาง = "Notewise หยิบประโยคสำคัญออกมาให้"
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <rect x="5" y="3.5" width="22" height="25" rx="3.5" fill="var(--color-ballpoint)" />
      <rect x="8.5" y="14" width="15" height="5.5" rx="1.2" fill="var(--color-highlighter)" transform="rotate(-4 16 16.75)" />
      <path d="M10 10h12M10 16.8h10M10 23h8" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M10 16.8h10" stroke="var(--color-graphite)" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}
