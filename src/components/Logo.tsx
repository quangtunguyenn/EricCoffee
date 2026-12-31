/** Logo gốc đã chuyển sang vector, tô màu bằng CSS mask nên dùng được trên cả nền sáng lẫn nền tối. */
export default function Logo({ className = "" }: { className?: string }) {
  return <span role="img" aria-label="Eric Coffee" className={`logo ${className}`} />;
}
