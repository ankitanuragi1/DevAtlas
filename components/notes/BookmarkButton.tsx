
"use client";

import { Bookmark } from "lucide-react";
import { useEffect, useState } from "react";

interface BookmarkButtonProps {
  technology: string;
  topic: string;
}

export default function BookmarkButton({
  technology,
  topic,
}: BookmarkButtonProps) {
  const [bookmarked, setBookmarked] = useState(false);

  const storageKey = `devatlas-bookmark-${technology}-${topic}`;

  useEffect(() => {
    setBookmarked(localStorage.getItem(storageKey) === "true");
  }, [storageKey]);

  function toggleBookmark() {
    const next = !bookmarked;
    setBookmarked(next);

    if (next) {
      localStorage.setItem(storageKey, "true");
    } else {
      localStorage.removeItem(storageKey);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleBookmark}
      aria-label={bookmarked ? "Remove bookmark" : "Bookmark this topic"}
      title={bookmarked ? "Remove bookmark" : "Bookmark this topic"}
      aria-pressed={bookmarked}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
        bookmarked
          ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-500"
          : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      <Bookmark
        className="h-4 w-4"
        fill={bookmarked ? "currentColor" : "none"}
      />
    </button>
  );
}
