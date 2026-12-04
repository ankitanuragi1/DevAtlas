"use client";

import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

interface TopicCompletionProps {
  technology: string;
  topic: string;
  technologyTitle: string;
}

export default function TopicCompletion({
  technology,
  topic,
  technologyTitle,
}: TopicCompletionProps) {
  const [completed, setCompleted] = useState(false);

  const storageKey = `devatlas-completed-${technology}-${topic}`;

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    setCompleted(saved === "true");
  }, [storageKey]);

  function handleToggle() {
    const nextCompleted = !completed;

    if (nextCompleted) {
      localStorage.setItem(storageKey, "true");
    } else {
      localStorage.removeItem(storageKey);
    }

    setCompleted(nextCompleted);

    window.dispatchEvent(
      new Event("devatlas-progress-updated")
    );
  }

  return (
    <div
      className={`mb-10 rounded-2xl border p-5 transition-colors sm:p-6 ${
        completed
          ? "border-emerald-500/30 bg-emerald-500/5"
          : "border-border bg-muted/20"
      }`}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-4">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              completed
                ? "bg-emerald-500 text-white"
                : "bg-emerald-500/10 text-emerald-500"
            }`}
          >
            <CheckCircle2 className="h-5 w-5" />
          </div>

          <div>
            <h2 className="font-semibold">
              {completed
                ? "Topic completed"
                : "Finished this topic?"}
            </h2>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {completed
                ? `You've completed this ${technologyTitle} topic.`
                : `Mark this topic complete and continue through the ${technologyTitle} learning path.`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggle}
          className={`inline-flex h-10 shrink-0 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors ${
            completed
              ? "border border-border bg-background hover:bg-muted"
              : "bg-emerald-500 text-white hover:bg-emerald-600"
          }`}
        >
          {completed ? "Completed ✓" : "Mark as complete"}
        </button>
      </div>
    </div>
  );
}