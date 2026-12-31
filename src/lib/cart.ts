"use client";
import { useSyncExternalStore } from "react";
import { getProduct, products, type Product } from "@/data/products";

/** Giỏ hàng: mã sản phẩm và số lượng. Giữ lại giữa các trang và lần ghé sau. */
export type Cart = Record<string, number>;
const KEY = "eric-coffee-gio";
const EMPTY: Cart = {};
export const MAX_QTY = 999;

let cart: Cart | null = null;
let drawerOpen = false;
let added: { slug: string; at: number } | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

function read(): Cart {
  if (cart) return cart;
  cart = {};
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, unknown>;
    for (const p of products) {
      const n = raw?.[p.slug];
      if (typeof n === "number" && Number.isInteger(n) && n > 0) cart[p.slug] = Math.min(n, MAX_QTY);
    }
  } catch { /* dữ liệu hỏng: bắt đầu giỏ mới */ }
  return cart;
}

export function setQty(slug: string, qty: number) {
  const next = { ...read() };
  const n = Math.max(0, Math.min(MAX_QTY, Math.floor(qty) || 0));
  if (n === 0) delete next[slug]; else next[slug] = n;
  cart = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* chế độ riêng tư: chỉ giữ trong phiên */ }
  emit();
}
export function addToCart(slug: string, qty = 1, notify = true) {
  if (notify) added = { slug, at: Date.now() };
  setQty(slug, (read()[slug] ?? 0) + qty);
}
export function setDrawer(open: boolean) { drawerOpen = open; if (open) added = null; emit(); }
export function clearAdded() { added = null; emit(); }

export const useCart = () => useSyncExternalStore(subscribe, read, () => EMPTY);
export const useDrawer = () => useSyncExternalStore(subscribe, () => drawerOpen, () => false);
export const useAdded = () => useSyncExternalStore(subscribe, () => added, () => null);

/** Đủ khối lượng thì tính giá sỉ */
export const unitPrice = (p: Product, qty: number) => (p.bulk && qty >= p.bulk.from ? p.bulk.price : p.price);
export function cartLines(c: Cart) {
  return Object.entries(c).flatMap(([slug, qty]) => {
    const p = getProduct(slug);
    return p ? [{ p, qty, unit: unitPrice(p, qty), total: unitPrice(p, qty) * qty }] : [];
  });
}
export const cartTotal = (c: Cart) => cartLines(c).reduce((s, l) => s + l.total, 0);
