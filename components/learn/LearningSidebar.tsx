"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Menu, X, Search, ChevronRight } from "lucide-react";

import { technologyTopics } from "@/data/topics";
import { getTopicGroups } from "@/data/topicGroups";

import LearningSidebarGroup from "./LearningSidebarGroup";
import TechnologyIcon from "@/components/common/TechnologyIcon";

interface LearningSidebarProps {
  technology: string;
}

export default function LearningSidebar({
  technology,
}: LearningSidebarProps) {
  const pathname = usePathname();

  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const slug = technology.toLowerCase();

  const topics = technologyTopics[slug] ?? [];

  const groups = useMemo(
    () => getTopicGroups(slug, topics),
    [slug, topics]
  );

  /*
   * Search direct topics + nested subtopics
   */
  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return groups;
    }

    return groups
      .map((group) => {
        const directTopics = group.slugs.filter(
          (topicSlug) => {
            const topic = topics.find(
              (item) => item.slug === topicSlug
            );

            return topic?.title
              .toLowerCase()
              .includes(query);
          }
        );

        const subgroups = group.subgroups
          ?.map((subgroup) => ({
            ...subgroup,
            items: subgroup.items.filter((item) =>
              item.title.toLowerCase().includes(query)
            ),
          }))
          .filter(
            (subgroup) => subgroup.items.length > 0
          );

        return {
          ...group,
          slugs: directTopics,
          subgroups,
        };
      })
      .filter(
        (group) =>
          group.slugs.length > 0 ||
          Boolean(group.subgroups?.length)
      );
  }, [groups, topics, search]);


  const activeTopic = topics.find(
    (topic) =>
      pathname === `/learn/${slug}/${topic.slug}`
  );

  const activeSubtopic = groups
    .flatMap((group) => group.subgroups ?? [])
    .flatMap((subgroup) => subgroup.items)
    .find(
      (item) =>
        pathname === `/learn/${slug}/${item.slug}`
    );

  const activeGroup = groups.find(
    (group) =>
      (activeTopic && group.slugs.includes(activeTopic.slug)) ||
      group.subgroups?.some((subgroup) =>
        subgroup.items.some(
          (item) =>
            pathname === `/learn/${slug}/${item.slug}`
        )
      )
  );

  const currentTopicTitle =
    activeTopic?.title ??
    activeSubtopic?.title ??
    technology;

  /*
   * Convert topic slugs into actual topic objects
   */
  const getTopicItems = (slugs: string[]) => {
    return slugs
      .map((topicSlug) =>
        topics.find(
          (topic) => topic.slug === topicSlug
        )
      )
      .filter(
        (
          topic
        ): topic is (typeof topics)[number] =>
          Boolean(topic)
      );
  };

  /*
   * Total visible topics
   */
  const topicCount = filteredGroups.reduce(
    (total, group) => {
      const directCount = group.slugs.length;

      const subgroupCount =
        group.subgroups?.reduce(
          (count, subgroup) =>
            count + subgroup.items.length,
          0
        ) ?? 0;

      return total + directCount + subgroupCount;
    },
    0
  );

  /*
   * Close mobile sidebar after navigation
   */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Mobile menu button */}
      {/* Mobile breadcrumb navigation */}
      <div
        className="
    fixed left-4 top-[55px] z-40
    flex h-12 items-center gap-3
    border-b border-border
    bg-background/95
    px-4
    backdrop-blur
    lg:hidden
  "
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="
      flex h-8 w-8 shrink-0
      items-center justify-center
      rounded-md
      text-muted-foreground
      hover:bg-muted
      hover:text-foreground
    "
          aria-label="Open learning menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex min-w-0 items-center gap-2 overflow-hidden text-sm">
          {activeGroup ? (
            <>
              <span className="shrink-0 truncate text-muted-foreground">
                {activeGroup.title}
              </span>

              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            </>
          ) : null}

          <span className="truncate font-medium text-foreground">
            {currentTopicTitle}
          </span>
        </div>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="
            fixed inset-0 z-40
            bg-black/50
            backdrop-blur-sm
            lg:hidden
          "
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          w-72
          border-r border-border
          bg-background
          transition-transform duration-200

          lg:sticky
          lg:top-0
          lg:z-0
          lg:h-screen
          lg:w-60
          lg:translate-x-0

          ${open
            ? "translate-x-0"
            : "-translate-x-full"
          }
        `}
      >
        {/* Header */}
        <div className="border-b border-border px-5 py-5">
          <div className="flex items-center justify-between">
            <Link
              href={`/learn/${slug}`}
              className="flex min-w-0 items-center gap-3"
            >
              <TechnologyIcon
                technology={slug}
                name={technology}
                className="
    h-8 w-8 shrink-0
    rounded-lg
    bg-emerald-500/10
  "
              />

              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold">
                  {technology}
                </h2>

                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  Learning path
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="
                rounded-md p-1.5
                text-muted-foreground
                hover:bg-muted
                hover:text-foreground
                lg:hidden
              "
              aria-label="Close learning menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="border-b border-border p-3">
          <div className="relative">
            <Search
              className="
                pointer-events-none
                absolute left-3 top-1/2
                h-3.5 w-3.5
                -translate-y-1/2
                text-muted-foreground
              "
            />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search topics..."
              className="
                h-9 w-full
                rounded-md
                border border-border
                bg-muted/30
                pl-9 pr-3
                text-xs
                outline-none
                transition
                placeholder:text-muted-foreground
                focus:border-emerald-500/60
                focus:bg-background
              "
            />
          </div>
        </div>

        {/* Topics */}
        <nav className="h-[calc(100vh-125px)] overflow-y-auto px-3 py-5">
          <div className="mb-3 flex items-center justify-between px-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Topics
            </p>

            <span className="text-[10px] tabular-nums text-muted-foreground">
              {topicCount}
            </span>
          </div>

          <div className="space-y-1">
            {filteredGroups.map((group) => {
              const groupTopics = getTopicItems(
                group.slugs
              );

              const hasActiveTopic =
                groupTopics.some(
                  (topic) =>
                    pathname ===
                    `/learn/${slug}/${topic.slug}`
                ) ||
                Boolean(
                  group.subgroups?.some((subgroup) =>
                    subgroup.items.some(
                      (item) =>
                        pathname ===
                        `/learn/${slug}/${item.slug}`
                    )
                  )
                );

              return (
                <LearningSidebarGroup
                  key={group.title}
                  title={group.title}
                  technology={slug}
                  items={groupTopics}
                  subgroups={group.subgroups}
                  defaultOpen={
                    hasActiveTopic ||
                    Boolean(search)
                  }
                />
              );
            })}
          </div>

          {/* Empty state */}
          {topicCount === 0 && (
            <div className="px-3 py-10 text-center">
              <Search className="mx-auto h-5 w-5 text-muted-foreground" />

              <p className="mt-3 text-xs text-muted-foreground">
                No topics found.
              </p>

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="
                    mt-2
                    text-xs
                    font-medium
                    text-emerald-500
                    hover:underline
                  "
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </nav>
      </aside>
    </>
  );
}