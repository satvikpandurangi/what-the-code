import { useEffect, useRef, useState } from "react";

export function Scene({
  accent,
  chapter,
  decorative = false,
}: {
  accent: string;
  chapter: number;
  decorative?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false),
    [fallback, setFallback] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.01 },
    );
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || !host.current) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    import("../lib/sceneRenderer")
      .then(({ mountScene }) => {
        if (!disposed && host.current) {
          try {
            cleanup = mountScene(host.current, chapter, accent);
          } catch {
            setFallback(true);
          }
        }
      })
      .catch(() => setFallback(true));
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [visible, chapter, accent]);
  return (
    <div
      className={`material-scene ${fallback ? "material-fallback" : ""}`}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : "Layered interface illustration"}
    >
      <div className="scene-canvas" ref={host} />
      {fallback && (
        <div className="material-fallback-layers">
          <i />
          <i />
          <i />
        </div>
      )}
    </div>
  );
}
