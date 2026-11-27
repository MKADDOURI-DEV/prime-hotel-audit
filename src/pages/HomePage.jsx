import { getContent } from "@/content";
import SiteShell from "@/components/site/SiteShell";
import CtaBand from "@/components/site/CtaBand";
import Hero from "@/components/home/Hero";
import Facts from "@/components/home/Facts";
import ServicesGrid from "@/components/home/ServicesGrid";
import ConversionBand from "@/components/home/ConversionBand";
import Expertise from "@/components/home/Expertise";
import LoiBand from "@/components/home/LoiBand";
import LegalRefs from "@/components/home/LegalRefs";
import MethodStrip from "@/components/home/MethodStrip";
import Benefits from "@/components/home/Benefits";
import Engagements from "@/components/home/Engagements";

export default function HomePage({ lang }) {
  const c = getContent(lang);

  return (
    <SiteShell lang={lang}>
      <Hero c={c} lang={lang} />
      <Facts items={c.home.facts} />
      <ServicesGrid c={c} lang={lang} />
      <ConversionBand c={c} lang={lang} />
      <Expertise c={c} lang={lang} />
      <LoiBand c={c} lang={lang} />
      <LegalRefs c={c} />
      <MethodStrip c={c} />
      <Benefits c={c} />
      <Engagements c={c} />
      <CtaBand
        lang={lang}
        title={c.home.cta.title}
        text={c.home.cta.text}
        primary={c.home.cta.primary}
        secondary={c.home.cta.secondary}
        primaryKey="contact"
        secondaryKey="methodologie"
      />
    </SiteShell>
  );
}