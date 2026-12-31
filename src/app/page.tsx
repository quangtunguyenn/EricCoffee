import About from "@/components/About";
import Articles from "@/components/Articles";
import Audience from "@/components/Audience";
import Brew from "@/components/Brew";
import Compare from "@/components/Compare";
import GalleryStrip from "@/components/GalleryStrip";
import Hero from "@/components/Hero";
import Lines from "@/components/Lines";
import PriceTable from "@/components/PriceTable";
import Process from "@/components/Process";
import QuoteSection from "@/components/QuoteSection";
import Reasons from "@/components/Reasons";
import Shelf from "@/components/Shelf";
import Sieve from "@/components/Sieve";
import Tape from "@/components/Tape";
import Verify from "@/components/Verify";
import Visit from "@/components/Visit";

export default function Home() {
  return (
    <>
      <Hero /><Tape /><About /><Lines /><Reasons /><Sieve /><Shelf /><PriceTable /><Verify /><Process />
      <Compare /><Brew /><Audience /><GalleryStrip /><Articles /><QuoteSection /><Visit />
    </>
  );
}
