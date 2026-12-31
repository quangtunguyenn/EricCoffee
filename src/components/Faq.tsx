import { faqs } from "@/data/content";
import { Plus } from "./Icons";

export default function Faq() {
  return (
    <div className="faq">
      {faqs.map((f) => <details key={f.q} name="faq"><summary>{f.q}<Plus /></summary><p>{f.a}</p></details>)}
    </div>
  );
}
