"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useRef, useState } from "react";
import { useDeviceTier } from "@/hooks/use-device-tier";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import styles from "./hero-scene.module.css";

const GlobeVisualization = dynamic(
  () => import("./globe-visualization").then((module) => module.GlobeVisualization),
  { ssr: false }
);

function useInViewport<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "180px 0px" }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return { ref, isInView };
}

export function HeroScene() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const deviceTier = useDeviceTier();
  const { ref, isInView } = useInViewport<HTMLDivElement>();

  if (prefersReducedMotion) {
    return (
      <div className={styles.staticOrb} ref={ref}>
        <div className={styles.orbHalo} />
        <div className={styles.orbCore} />
      </div>
    );
  }

  return (
    <div className={styles.canvasShell} ref={ref}>
      {isInView ? (
        <Suspense
          fallback={
            <div className={styles.staticOrb}>
              <div className={styles.orbHalo} />
              <div className={styles.orbCore} />
            </div>
          }
        >
          {
            // The WebGL scene is only mounted while the hero is near the viewport.
            // This prevents the canvas from burning frames after the user scrolls past it.
          }
          <GlobeVisualization deviceTier={deviceTier} />
        </Suspense>
      ) : (
        <div className={styles.staticOrb}>
          <div className={styles.orbHalo} />
          <div className={styles.orbCore} />
        </div>
      )}
    </div>
  );
}
