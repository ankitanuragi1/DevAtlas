
"use client";

import { useEffect, useState } from "react";

interface TocItem {
  id: string;
  title: string;
  level: number;
}

interface OnThisPageProps {
  targetId?: string;
}

export default function OnThisPage({
  targetId = "topic-content",
}: OnThisPageProps) {
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const container = document.getElementById(targetId);
    if (!container) return;

    const headings = Array.from(
      container.querySelectorAll<HTMLElement>("h1, h2, h3")
    );

    const usedIds = new Set<string>();

    const sections = headings
      .filter((heading) => heading.textContent?.trim())
      .map((heading, index) => {
        let id = heading.id;

        if (!id) {
          const base =
            heading.textContent
              ?.trim()
              .toLowerCase()
              .replace(/[^\w\s-]/g, "")
              .replace(/\s+/g, "-") || `section-${index + 1}`;

          id = base;
          let suffix = 2;

          while (document.getElementById(id) || usedIds.has(id)) {
            id = `${base}-${suffix++}`;
          }

          heading.id = id;
        }

        usedIds.add(id);
        heading.classList.add("scroll-mt-24");

        return {
          id,
          title: heading.textContent?.trim() ?? "",
          level: Number(heading.tagName.substring(1)),
        };
      });

    setItems(sections);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-100px 0px -70% 0px",
        threshold: 0,
      }
    );

    sections.forEach(({ id }) => {
      const heading = document.getElementById(id);
      if (heading) observer.observe(heading);
    });

    return () => observer.disconnect();
  }, [targetId]);

  return (
    <aside className="w-full">
      <div className="overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm">
        <div className="border-b border-border/60 px-4 py-4">
          <p className="text-sm font-semibold text-foreground">
            On this page
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {items.length} sections
          </p>
        </div>

        <div className="max-h-[calc(100vh-12rem)] overflow-y-auto p-3">
          {items.length > 0 ? (
            <nav aria-label="On this page" className="space-y-1">
              {items.map((item) => {
                const active = activeId === item.id;

                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={`
                      relative block rounded-lg px-3 py-2 text-xs
                      leading-5 transition-colors
                      ${
                        active
                          ? "bg-primary/10 font-semibold text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }
                      ${item.level === 1 ? "font-semibold" : ""}
                      ${item.level === 2 ? "ml-2" : ""}
                      ${item.level === 3 ? "ml-5 text-[11px]" : ""}
                    `}
                  >
                    {active && (
                      <span className="absolute bottom-2 left-0 top-2 w-0.5 rounded-full bg-primary" />
                    )}
                    {item.title}
                  </a>
                );
              })}
            </nav>
          ) : (
            <p className="px-2 py-3 text-xs text-muted-foreground">
              No sections available.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
