import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, List } from "lucide-react";

import CommonNavbar from "@/components/navigation/CommonNavbar";
import LearningSidebar from "@/components/learn/LearningSidebar";
import TopicHeader from "@/components/learn/TopicHeader";
import TopicCompletion from "@/components/learn/TopicCompletion";
import OnThisPage from "@/components/notes/OnThisPage";
import NotesContent from "@/components/notes/NotesContent";
import NoteNavigation from "@/components/notes/NoteNavigation";
import ReadingProgress from "@/components/notes/ReadingProgress";
import RecentlyViewedTracker from "@/components/notes/RecentlyViewedTracker";

import { getNoteContent } from "@/lib/content";
import { technologyTopics } from "@/data/topics";
import { getTopicGroups } from "@/data/topicGroups";

interface TopicPageProps {
  params: Promise<{
    technology: string;
    topic: string;
  }>;
}

function formatTechnologyName(slug: string) {
  const names: Record<string, string> = {
    javascript: "JavaScript",
    typescript: "TypeScript",
    react: "React",
    nodejs: "Node.js",
    express: "Express.js",
    html: "HTML",
    css: "CSS",
    mongodb: "MongoDB",
    mysql: "MySQL",
    cpp: "C++",
    python: "Python",
    git: "Git",
    github: "GitHub",
    docker: "Docker",
  };

  return (
    names[slug] ??
    slug.charAt(0).toUpperCase() + slug.slice(1)
  );
}

export async function generateMetadata({
  params,
}: TopicPageProps): Promise<Metadata> {
  const { technology, topic } = await params;

  const technologyTitle = formatTechnologyName(technology);

  const topicData = technologyTopics[technology]?.find(
    (item) => item.slug === topic
  );

  const topicTitle =
    topicData?.title ??
    topic
      .split("-")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(" ");

  return {
    title: `${topicTitle} — ${technologyTitle} | DevAtlas`,
    description:
      topicData?.description ??
      `Learn ${topicTitle} in ${technologyTitle} with structured notes, examples, and practical concepts.`,
  };
}

export default async function TopicPage({
  params,
}: TopicPageProps) {
  const { technology, topic } = await params;

  const content = getNoteContent(technology, topic);

  if (!content) {
    notFound();
  }

  const technologyTitle = formatTechnologyName(technology);

  const topics = technologyTopics[technology] ?? [];

  const topicGroups = getTopicGroups(technology, topics);

  const activeGroup = topicGroups.find(
    (group) =>
      group.slugs.includes(topic) ||
      group.subgroups?.some((subgroup) =>
        subgroup.items.some((item) => item.slug === topic)
      )
  );

  const currentIndex = topics.findIndex(
    (item) => item.slug === topic
  );

  const currentTopic =
    currentIndex >= 0 ? topics[currentIndex] : null;

  const previous =
    currentIndex > 0
      ? topics[currentIndex - 1].slug
      : null;

  const next =
    currentIndex >= 0 &&
      currentIndex < topics.length - 1
      ? topics[currentIndex + 1].slug
      : null;

  const progress =
    topics.length > 0 && currentIndex >= 0
      ? Math.round(
        ((currentIndex + 1) / topics.length) * 100
      )
      : 0;

  return (
    <div className="min-h-screen bg-background">
      <ReadingProgress />


      {/* Header */}
      <header className="sticky top-0 z-50">
        <CommonNavbar showLearning />
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        {/* Sidebar */}
        <aside className="w-0 shrink-0 lg:w-60 lg:border-r lg:border-border/60">
          <div className="lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto lg:py-6">
            <LearningSidebar
              technology={technologyTitle}
            />
          </div>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1">
          {/* Mobile Topic Navigation */}
          <div className="border-b border-border/60 lg:hidden">
            <div className="flex h-12 items-center justify-between gap-3 pl-14 pr-4">
              <div className="flex min-w-0 items-center gap-2 overflow-hidden text-sm">
                <span className="truncate text-muted-foreground">
                  {activeGroup?.title ?? technologyTitle}
                </span>

                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />

                <span className="truncate font-medium text-foreground">
                  {currentTopic?.title ?? topic}
                </span>
              </div>

              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                {currentIndex + 1}/{topics.length}
              </span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[1180px]">
            <div className="flex">
              {/* Article */}
              <article className="min-w-0 flex-1">
                <div id="topic-content">
                  <TopicHeader
                    technology={technology}
                    technologyTitle={technologyTitle}
                    topicTitle={currentTopic?.title ?? topic}
                  />
                  
                  <NotesContent
                    content={content}
                    technology={technology}
                    topic={topic}
                  />
                </div>


                {/* Bottom section */}
                <div className="mx-auto max-w-4xl px-5 pb-12 sm:px-8 lg:px-10">
                  <TopicCompletion
                    technology={technology}
                    topic={topic}
                    technologyTitle={technologyTitle}
                  />

                  {/* Previous / Next */}
                  <div className="border-t border-border/60 pt-8">
                    <NoteNavigation
                      technology={technology}
                      previous={previous}
                      next={next}
                    />
                  </div>

                  {/* Back to path */}
                  <div className="mt-8 flex justify-center">
                    <Link
                      href={`/learn/${technology}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-emerald-500"
                    >
                      <List className="h-4 w-4" />
                      View complete {technologyTitle} path
                    </Link>
                  </div>

                  <RecentlyViewedTracker
                    technology={technology}
                    topic={topic}
                  />
                </div>
              </article>

              {/* Right: On This Page */}

              <aside className="hidden w-64 shrink-0 xl:block">
                <div className="sticky top-20 px-4 py-8">
                  <OnThisPage targetId="topic-content" />
                </div>
              </aside>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}