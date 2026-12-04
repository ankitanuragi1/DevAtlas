
"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";

interface CompleteTopicButtonProps {
  technology: string;
  topic: string;
}

export default function CompleteTopicButton({
  technology,
  topic,
}: CompleteTopicButtonProps) {
  const [completed, setCompleted] = useState(false);

  const key = `devatlas-completed-${technology}-${topic}`;

  useEffect(() => {
    setCompleted(localStorage.getItem(key) === "true");
  }, [key]);

  function toggleCompleted() {
    const next = !completed;
    setCompleted(next);

    if (next) {
      localStorage.setItem(key, "true");
    } else {
      localStorage.removeItem(key);
    }

    window.dispatchEvent(new Event("progress-updated"));
  }

  return (
    <button
      type="button"
      onClick={toggleCompleted}
      aria-pressed={completed}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-3 sm:px-4 text-xs font-medium transition-colors sm:text-sm ${
        completed
          ? "border-emerald-500 bg-emerald-500 text-white"
          : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      <Check className="h-4 w-4 shrink-0" />
      <span>{completed ? "Completed" : "Mark as Complete"}</span>
    </button>
  );
}
