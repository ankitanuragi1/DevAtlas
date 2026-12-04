import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllRoadmapSlugs, getRoadmap } from "@/data/roadmaps";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllRoadmapSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const roadmap = getRoadmap(slug);
  if (!roadmap) return {};
  return {
    title: `${roadmap.title} Roadmap — DevAtlas`,
    description: roadmap.tagline,
  };
}

export default async function RoadmapDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const roadmap = getRoadmap(slug);
  if (!roadmap) notFound();

  const totalTopics = roadmap.stages.reduce((sum, s) => sum + s.topics.length, 0);

  return (
    <main className="bg-background text-foreground">
      {/* Header */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
          <Link
            href="/roadmaps"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            ← All roadmaps
          </Link>

          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-primary">
            {roadmap.category} · {roadmap.level}
          </p>

          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {roadmap.title}
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {roadmap.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-8 border-t border-border pt-6 text-sm">
            <div>
              <div className="text-2xl font-semibold tabular-nums">{roadmap.stages.length}</div>
              <div className="text-muted-foreground">Stages</div>
            </div>
            <div>
              <div className="text-2xl font-semibold tabular-nums">{totalTopics}</div>
              <div className="text-muted-foreground">Topics</div>
            </div>
            <div>
              <div className="text-2xl font-semibold">{roadmap.level.split(" → ")[0]}</div>
              <div className="text-muted-foreground">Starting level</div>
            </div>
          </div>
        </div>
      </section>

      {/* Path */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <h2 className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          The Path
        </h2>
        <p className="mb-12 text-muted-foreground">
          Follow each stage in order — every one builds on what came before it.
        </p>

        <ol className="relative">
          {/* connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-[19px] top-2 bottom-2 w-px bg-border sm:left-[23px]"
          />

          {roadmap.stages.map((stage, index) => (
            <li key={stage.id} className="relative pb-12 pl-14 last:pb-0 sm:pl-16">
              {/* waypoint marker */}
              <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-sm font-semibold tabular-nums sm:h-12 sm:w-12">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                <h3 className="text-lg font-semibold sm:text-xl">{stage.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{stage.description}</p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {stage.topics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-6 py-14 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold">Ready to start this path?</h2>
            <p className="mt-1 text-muted-foreground">
              Pair this roadmap with structured notes in the Learn section.
            </p>
          </div>
          <Link
            href="/learn"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Explore Learning
          </Link>
        </div>
      </section>
    </main>
  );
}