import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cases } from "@/content/cases";
import { hedgeFund } from "@/content/ventures";
import type { Venture } from "@/content/types";
import { ArchDiagram } from "@/components/ArchDiagram";
import { CaseCTA, CaseHero, FeatureGrid, MetricsStrip, Stack } from "@/components/case/parts";
import { Reveal, Section } from "@/components/ui";
import { img } from "@/lib/asset";

/** Case pages built from content alone. SAECULA and HyeLynk have their own hand-built pages. */
const pages: Venture[] = [...cases, hedgeFund];

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map((v) => ({ slug: v.slug }));
}

const find = (slug: string) => pages.find((v) => v.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const v = find((await params).slug);
  if (!v) return {};
  return {
    title: `${v.name} case study`,
    description: `${v.name}: ${v.tagline} ${v.overview[0]}`,
    alternates: { canonical: `work/${v.slug}/` },
    openGraph: { title: `${v.name} · ${v.category}`, url: `work/${v.slug}/` },
  };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const v = find((await params).slug);
  if (!v) notFound();
  const counts = {
    verified: v.capabilities.filter((c) => c.status === "verified").length,
    building: v.capabilities.filter((c) => c.status === "in-development").length,
    planned: v.capabilities.filter((c) => c.status === "planned").length,
  };
  return (
    <div className="relative">
      <CaseHero
        v={v}
        accent="cyan"
        gradient="radial-gradient(60% 60% at 85% 30%, rgb(101 59 255 / 0.28), transparent 70%), radial-gradient(50% 50% at 10% 80%, rgb(0 229 255 / 0.12), transparent 70%)"
        media={
          v.shots && (
            <div className="relative mx-auto flex max-w-xl items-end justify-center gap-4">
              <img src={img(v.shots.desktop)} alt={v.shots.alt} width={1440} height={900} fetchPriority="high" className="w-[78%] rounded-2xl ring-1 ring-white/10 drop-shadow-[0_40px_80px_rgb(0_0_0/0.7)]" />
              {v.shots.mobile && (
                <img src={img(v.shots.mobile)} alt="" width={390} height={844} className="mb-[-6%] w-[22%] rounded-xl ring-1 ring-white/10" />
              )}
            </div>
          )
        }
      />
      <MetricsStrip metrics={v.metrics} statusNote={v.statusNote} />

      <Section label="Features">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Every feature, with its status</p>
          <h2 className="display mt-5 text-[clamp(28px,4.4vw,60px)] uppercase">What&apos;s built</h2>
          <p className="mt-5 text-lg text-silver">
            {counts.verified} in the product today · {counts.building} built but partial or switched off
            {counts.planned ? ` · ${counts.planned} planned` : ""}. Statuses come from the repository, checked{" "}
            {v.metrics[0]?.checked}.
          </p>
        </Reveal>
        <FeatureGrid caps={v.capabilities} />
      </Section>

      <Section id="architecture" label="Architecture">
        <Reveal>
          <p className="eyebrow">Architecture</p>
          <h2 className="display mt-5 text-[clamp(28px,4.4vw,60px)] uppercase">How it fits together</h2>
        </Reveal>
        <Reveal className="mt-14"><ArchDiagram arch={v.architecture} accent="#00E5FF" /></Reveal>
        <Stack items={v.stack} />
      </Section>

      <CaseCTA v={v} />
    </div>
  );
}
