"use client";
import { createContext, useContext, useState, useCallback, useRef, useEffect, ReactNode } from "react";

export const TOPICS = [
  { name: "Motion",  sub: "Kinematics, dynamics,\nmomentum & energy",   color: "#4fd9e8", size: 1.2, orbit: 5.0,  speed: 0.32, slug: "motion"  },
  { name: "Matter",  sub: "Thermal, gas laws,\nsolids & fluids",         color: "#f5c842", size: 1.0, orbit: 8.0,  speed: 0.24, slug: "matter"  },
  { name: "Waves",   sub: "Oscillations, wave\nbehaviour & optics",      color: "#a78bfa", size: 1.1, orbit: 11.0, speed: 0.18, slug: "waves"   },
  { name: "Fields",  sub: "Gravitational, electric\n& magnetic fields",  color: "#34d399", size: 1.0, orbit: 14.5, speed: 0.13, slug: "fields"  },
  { name: "Nuclear", sub: "Radioactivity, fission,\nfusion & particles", color: "#fb923c", size: 1.1, orbit: 18.0, speed: 0.09, slug: "nuclear" },
];

export type Topic = typeof TOPICS[0];

interface SolarContextValue {
  activeTopic: Topic | null;
  setActiveTopic: (t: Topic | null) => void;
  heroVisible: boolean;
  notifyCanvasReady: () => void;
}

const SolarContext = createContext<SolarContextValue>({
  activeTopic: null,
  setActiveTopic: () => {},
  heroVisible: true,
  notifyCanvasReady: () => {},
});

export function SolarProvider({ children }: { children: ReactNode }) {
  const [activeTopic, setActiveTopicRaw] = useState<Topic | null>(null);

  // ── Fix: useRef does NOT call function initialisers (unlike useState).
  //    Read the slug eagerly and store the string result directly.
  const pendingSlugRef = useRef<string | null>(null);
  useEffect(() => {
    // Runs once on mount (client only). Grab the slug from the current URL.
    const slug = window.location.pathname.replace(/^\//, "").split("/")[0];
    const match = TOPICS.find(t => t.slug === slug);
    pendingSlugRef.current = match?.slug ?? null;
  }, []);

  const setActiveTopic = useCallback((t: Topic | null) => {
    setActiveTopicRaw(t);
    const url = t ? `/${t.slug}` : "/";
    if (typeof window !== "undefined" && window.location.pathname !== url) {
      window.history.pushState({}, "", url);
    }
  }, []);

  // Called by SolarCanvas after init() completes — scene is ready to animate.
  const notifyCanvasReady = useCallback(() => {
    const slug = pendingSlugRef.current;
    pendingSlugRef.current = null;
    if (slug) {
      const topic = TOPICS.find(t => t.slug === slug);
      // Use setActiveTopicRaw so we don't re-push to history (URL is already correct).
      if (topic) setActiveTopicRaw(topic);
    }
  }, []);

  return (
    <SolarContext.Provider value={{
      activeTopic,
      setActiveTopic,
      heroVisible: activeTopic === null,
      notifyCanvasReady,
    }}>
      {children}
    </SolarContext.Provider>
  );
}

export function useSolar() { return useContext(SolarContext); }