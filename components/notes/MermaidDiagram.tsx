
"use client";

import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  chart: string;
}

export default function MermaidDiagram({
  chart,
}: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      if (!containerRef.current) return;

      try {
        mermaid.initialize({
          startOnLoad: false,
          theme: "default",
          securityLevel: "strict",
        });

        const id = `mermaid-${Math.random().toString(36).slice(2)}`;
        const { svg } = await mermaid.render(id, chart);

        if (!cancelled && containerRef.current) {
          containerRef.current.innerHTML = svg;
          setError(false);
        }
      } catch {
        if (!cancelled) setError(true);
      }
    }

    renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [chart]);

  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-border bg-card p-4">
      {error ? (
        <p className="text-sm text-destructive">
          Unable to render diagram.
        </p>
      ) : (
        <div
          ref={containerRef}
          className="flex min-w-0 justify-center [&_svg]:h-auto [&_svg]:max-w-full"
        />
      )}
    </div>
  );
}
