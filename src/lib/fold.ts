import type { Kit } from "./motion";
import { isGliding, shiftScroll } from "./smooth";

/**
 * Cảnh ghim chỉ diễn trọn khi cuộn xuống. Khi cảnh đã trôi hẳn lên trên màn hình thì rút ngắn quãng cuộn,
 * để lúc cuộn ngược khách đi qua nhanh. Khi khách đã ở phía trên cảnh thì trả lại độ dài đầy đủ.
 * Cả hai lần đổi đều diễn ra ngoài màn hình. Gọi bên trong useMotion.
 */
export function foldWhenPassed({ gsap, ScrollTrigger }: Kit, el: HTMLElement, set: (folded: boolean) => void) {
  let folded = false, alive = true;

  const apply = (next: boolean) => {
    if (!alive || folded === next) return;
    const r = el.getBoundingClientRect();
    if (next ? r.bottom > 0 : r.top < window.innerHeight) return;
    folded = next;
    set(next);
    if (next) shiftScroll(el.getBoundingClientRect().bottom - r.bottom);
    ScrollTrigger.refresh();
  };
  const past = () => el.getBoundingClientRect().bottom <= 0;
  // Đang lướt bằng con lăn thì đổi ngay. Vuốt tay hoặc kéo thanh cuộn thì chờ dừng, tránh cắt ngang đà của trình duyệt.
  const settle = () => { if (past()) apply(true); };

  ScrollTrigger.create({
    trigger: el, start: "top bottom", end: "bottom top",
    onLeave: () => gsap.delayedCall(0, () => { if (isGliding()) apply(true); }),
    onLeaveBack: () => gsap.delayedCall(0, () => apply(false)),
  });
  ScrollTrigger.addEventListener("scrollEnd", settle);
  return () => { alive = false; ScrollTrigger.removeEventListener("scrollEnd", settle); if (folded) set(false); };
}
