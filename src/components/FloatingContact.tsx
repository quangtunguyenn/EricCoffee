import { site } from "@/data/site";
import { Facebook, Messenger, Phone, Zalo } from "./Icons";

export default function FloatingContact() {
  return (
    <aside className="float" aria-label="Liên hệ nhanh">
      <a className="float__phone" href={`tel:${site.phone}`} aria-label={`Gọi ${site.phoneLabel}`}><Phone width={24} height={24} /><span>Gọi xưởng</span></a>
      <a href={site.zalo} target="_blank" rel="noreferrer" aria-label="Nhắn Zalo"><Zalo /><span>Zalo</span></a>
      <a href={site.messenger} target="_blank" rel="noreferrer" aria-label="Nhắn Messenger"><Messenger /><span>Messenger</span></a>
      <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Xem fanpage Facebook"><Facebook /><span>Fanpage</span></a>
    </aside>
  );
}
