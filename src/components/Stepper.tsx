"use client";
import { useState } from "react";
import { MAX_QTY } from "@/lib/cart";
import { Minus, Plus } from "./Icons";

type Props = { value: number; onChange: (n: number) => void; label: string; unit: string; min?: number };

export default function Stepper({ value, onChange, label, unit, min = 0 }: Props) {
  // Giữ riêng chữ đang gõ, để xóa trắng ô không làm mất món khỏi giỏ
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <div className="stepper" role="group" aria-label={`Số lượng ${label}`}>
      <button type="button" aria-label="Bớt 1" disabled={value <= min} onClick={() => onChange(value - 1)}><Minus /></button>
      <label><input inputMode="numeric" aria-label={`Số lượng, tính bằng ${unit}`} value={draft ?? value} style={{ width: `${String(draft ?? value).length + 0.7}ch` }}
        onFocus={(e) => e.target.select()}
        onChange={(e) => { const t = e.target.value.replace(/\D/g, "").slice(0, 3); setDraft(t); if (+t >= 1) onChange(+t); }}
        onBlur={() => setDraft(null)} />{unit}</label>
      <button type="button" aria-label="Thêm 1" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}><Plus /></button>
    </div>
  );
}
