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
  setActiveTopic: (t: Topic | null, noUrlChange?: boolean) => void;
  heroVisible: boolean;
  loadingDone: boolean;
  panelHidden: boolean;
  setPanelHidden: (v: boolean) => void;
  notifyCanvasReady: () => void;
  notifyBackComplete: () => void;
  notifyLoadingComplete: () => void;
}

const SolarContext = createContext<SolarContextValue>({
  activeTopic: null,
  setActiveTopic: () => {},
  heroVisible: true,
  loadingDone: false,
  panelHidden: false,
  setPanelHidden: () => {},
  notifyCanvasReady: () => {},
  notifyBackComplete: () => {},
  notifyLoadingComplete: () => {},
});

export function SolarProvider({ children }: { children: ReactNode }) {
  const [activeTopic, setActiveTopicRaw] = useState<Topic | null>(null);
  // Always start true (server + client match → no hydration mismatch).
  // useEffect corrects it client-side when there is a slug in the URL.
  const [heroVisible,  setHeroVisible]  = useState(true);
  const [loadingDone,  setLoadingDone]  = useState(false);
  const [panelHidden,  setPanelHidden]  = useState(false);

  const loadingDoneRef  = useRef(false);
  const pendingTopicRef = useRef<Topic | null>(null);

  // Correct heroVisible client-side (runs only on client, no hydration mismatch)
  useEffect(() => {
    const slug = window.location.pathname.replace(/^\//, "").split("/")[0];
    if (TOPICS.find(t => t.slug === slug)) setHeroVisible(false);
  }, []);

  const setActiveTopic = useCallback((t: Topic | null, noUrlChange = false) => {
    setActiveTopicRaw(t);
    if (t) setHeroVisible(false);
    if (!noUrlChange) {
      const url = t ? `/${t.slug}` : "/";
      if (typeof window !== "undefined" && window.location.pathname !== url) {
        window.history.pushState({}, "", url);
      }
    }
  }, []);

  // Called by SolarCanvas after canvas init.
  // Reads URL directly (avoids useEffect race with SolarCanvas's useEffect).
  const notifyCanvasReady = useCallback(() => {
    const seg = window.location.pathname.replace(/^\//, "").split("/")[0];
    const topic = TOPICS.find(t => t.slug === seg);
    if (!topic) return;
    setHeroVisible(false);
    if (loadingDoneRef.current) {
      setActiveTopicRaw(topic);
    } else {
      pendingTopicRef.current = topic;
    }
  }, []);

  // Called by HomeScene when the 1500ms loading screen finishes.
  // Triggers any topic animation that was waiting behind the loading screen.
  const notifyLoadingComplete = useCallback(() => {
    loadingDoneRef.current = true;
    setLoadingDone(true);
    const topic = pendingTopicRef.current;
    if (topic) {
      pendingTopicRef.current = null;
      setHeroVisible(false); // ensure hero is hidden before animation starts
      setActiveTopicRaw(topic);
    }
  }, []);

  // Called by SolarCanvas after zoom-OUT animation completes.
  const notifyBackComplete = useCallback(() => {
    setHeroVisible(true);
  }, []);

  // Browser back / forward button support
  useEffect(() => {
    const handlePop = () => {
      const seg = window.location.pathname.replace(/^\//, "").split("/")[0];
      const topic = TOPICS.find(t => t.slug === seg);
      if (topic) {
        setActiveTopicRaw(topic);
        setHeroVisible(false);
      } else {
        setActiveTopicRaw(null);
        // heroVisible → true only after canvas zoom-out (notifyBackComplete)
      }
    };
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  return (
    <SolarContext.Provider value={{
      activeTopic,
      setActiveTopic,
      heroVisible,
      loadingDone,
      panelHidden,
      setPanelHidden,
      notifyCanvasReady,
      notifyBackComplete,
      notifyLoadingComplete,
    }}>
      {children}
    </SolarContext.Provider>
  );
}

export function useSolar() { return useContext(SolarContext); }
