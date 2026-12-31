export default function Seal({ className = "" }: { className?: string }) {
  return (
    <div className={`seal ${className}`} aria-hidden>
      <svg viewBox="0 0 200 200" className="seal__ring">
        <defs><path id="seal-path" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" /></defs>
        <circle cx="100" cy="100" r="98" className="seal__disc" />
        <circle cx="100" cy="100" r="92" className="seal__line" />
        <circle cx="100" cy="100" r="60" className="seal__line" />
        <text><textPath href="#seal-path" textLength="462">Rang mộc nguyên chất • Di Linh • Lâm Đồng • </textPath></text>
      </svg>
      <span className="logo seal__logo" />
    </div>
  );
}
