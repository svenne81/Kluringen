import { useEffect, useRef, type ReactNode } from "react";

/**
 * TV: gör ett högt kort skrollbart och följer skrolläget (0..1) som mobilerna styr.
 * Innehållet får sin naturliga höjd så att det finns något att skrolla.
 */
export function TvScrollArea({
  position,
  className = "",
  children,
}: {
  position: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () => {
      const max = el.scrollHeight - el.clientHeight;
      el.scrollTop = max > 0 ? max * Math.max(0, Math.min(1, position)) : 0;
    };
    apply();
    const timer = window.setTimeout(apply, 250);
    return () => window.clearTimeout(timer);
  }, [position, children]);
  return (
    <div ref={ref} className={"tv-scroll-area " + className} data-testid="tv-scroll-area" data-scroll-position={position}>
      {children}
    </div>
  );
}
