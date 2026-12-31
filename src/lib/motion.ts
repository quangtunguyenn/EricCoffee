"use client";
import { useEffect, useLayoutEffect, type DependencyList, type RefObject } from "react";

/**
 * Chuyển động nạp sau: trang hiện xong và trình duyệt rảnh, hoặc khách chạm, cuộn, gõ phím, thì mới tải GSAP.
 * Mỗi phần dựng trong một nhịp riêng để không chặn thao tác của khách.
 */
type Lib = typeof import("./gsap");
export type Kit = Lib & {
  /** true: thư viện vừa nạp xong khi trang đã hiện. Khối đang nằm trong màn hình thì để yên, không giấu đi rồi diễn lại. */
  cold: boolean;
  /** Dựng chuyển động cho từng khối khi khối sắp vào màn hình. margin tính theo phần trăm chiều cao màn hình. */
  near: (els: Iterable<Element>, build: (el: HTMLElement) => void | (() => void), margin?: number) => void;
};

const INTENT = ["pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;
let lib: Lib | null = null;
let tail: Promise<Lib> | null = null;

function awake() {
  return new Promise<void>((done) => {
    const go = () => { INTENT.forEach((e) => window.removeEventListener(e, go)); done(); };
    INTENT.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    const rest = () => ("requestIdleCallback" in window ? window.requestIdleCallback(go, { timeout: 2500 }) : setTimeout(go, 300));
    if (document.readyState === "complete") rest(); else window.addEventListener("load", rest, { once: true });
  });
}

/** Xếp việc vào hàng, mỗi việc một nhịp. Việc hỏng không kéo theo việc sau. */
export function whenAwake(job: (lib: Lib) => void) {
  tail ??= awake().then(() => import("./gsap")).then((l) => (lib = l));
  tail = tail.then((l) => new Promise<Lib>((next) => setTimeout(() => {
    try { job(l); } catch (e) { console.error(e); }
    next(l);
  }, 0)));
}

function nearIn(self: gsap.Context, cold: boolean): Kit["near"] {
  return (els, build, margin = 60) => {
    const run = (el: Element) => { self.add(() => build(el as HTMLElement)); };
    const h = window.innerHeight;
    const list = Array.from(els, (el) => ({ el, top: el.getBoundingClientRect().top }));
    const wait = list.filter(({ el, top }) => {
      // Phần dài (cảnh ghim) luôn được dựng, khối thường đã thấy rồi thì thôi
      if (cold && margin <= 60 && top < h * 0.88) return false;
      if (!cold && top < h * (1 + margin / 100)) { run(el); return false; }
      return true;
    });
    if (!wait.length) return;
    const io = new IntersectionObserver((hits) => hits.forEach((x) => { if (x.isIntersecting) { io.unobserve(x.target); run(x.target); } }), { rootMargin: `${margin}% 0px` });
    wait.forEach(({ el }) => io.observe(el));
    self.add(() => () => io.disconnect());
  };
}

const useIsoEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Như useGSAP: mọi thứ tạo trong setup được gỡ sạch khi rời trang hoặc khi deps đổi. */
export function useMotion(root: RefObject<HTMLElement | null>, setup: (kit: Kit) => void | (() => void), deps: DependencyList = []) {
  useIsoEffect(() => {
    let gone = false, ctx: gsap.Context | undefined;
    const start = (l: Lib, cold: boolean) => {
      if (gone || !root.current) return;
      ctx = l.gsap.context(() => {}, root.current);
      const kit: Kit = { ...l, cold, near: nearIn(ctx, cold) };
      ctx.add(() => setup(kit));
    };
    if (lib) start(lib, false); else whenAwake((l) => start(l, true));
    return () => { gone = true; ctx?.revert(); };
  }, deps);
}
