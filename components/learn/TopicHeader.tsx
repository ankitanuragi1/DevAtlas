
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface TopicHeaderProps {
  technology: string;
  technologyTitle: string;
  topicTitle: string;
}

export default function TopicHeader({
  technology,
  technologyTitle,
  topicTitle,
}: TopicHeaderProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mx-auto max-w-4xl px-5 py-4 sm:px-8 lg:px-10"
    >
      <ol className="flex min-w-0 flex-nowrap items-center gap-1.5 text-[11px] text-muted-foreground sm:gap-2 sm:text-xs">
        <li className="shrink-0">
          <Link
            href="/learn"
            className="inline-flex items-center gap-1 hover:text-foreground"
          >
            <Home className="h-3.5 w-3.5" />
            Learn
          </Link>
        </li>

        <li className="shrink-0">
          <ChevronRight className="h-3 w-3" />
        </li>

        <li className="min-w-0 shrink">
          <Link
            href={`/learn/${technology}`}
            className="block truncate hover:text-foreground"
          >
            {technologyTitle}
          </Link>
        </li>

        <li className="shrink-0">
          <ChevronRight className="h-3 w-3" />
        </li>

        <li
          aria-current="page"
          className="min-w-0 flex-1 truncate font-medium text-foreground"
        >
          {topicTitle}
        </li>
      </ol>
    </nav>
  );
}
