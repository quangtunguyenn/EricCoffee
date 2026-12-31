import type Lenis from "lenis";

/** Lenis đang chạy, để nơi khác chỉnh vị trí cuộn mà không làm khựng đà lăn. */
let current: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { current = l; };
export const isGliding = () => current?.isScrolling === "smooth";

/** Dời cả trang một đoạn. Đà cuộn đang có được dời theo nên mắt không thấy nhảy. */
export function shiftScroll(dy: number) {
  if (Math.abs(dy) < 1) return;
  const y = window.scrollY + dy;
  if (current && isGliding()) {
    const a = (current as unknown as { animate: { from: number; to: number; value: number } }).animate;
    a.from += dy; a.to += dy; a.value += dy;
    current.targetScroll += dy;
    current.animatedScroll += dy;
    window.scrollTo({ top: y, behavior: "instant" });
  } else if (current) {
    current.scrollTo(y, { immediate: true, force: true });
  } else window.scrollTo({ top: y, behavior: "instant" });
}
