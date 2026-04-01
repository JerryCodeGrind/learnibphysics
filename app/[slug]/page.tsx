"use client";
import { use, useEffect } from "react";
import { useSolar, TOPICS } from "@/app/SolarContext";
import { notFound } from "next/navigation";

export default function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { setActiveTopic, activeTopic } = useSolar();

  const topic = TOPICS.find(t => t.slug === slug);
  if (!topic) notFound();

  useEffect(() => {
    // Hard navigation landed here — set the topic so canvas animates in.
    // setActiveTopic now uses history.pushState (not router.push) so this
    // won't cause another navigation loop.
    if (activeTopic?.slug !== slug) {
      setActiveTopic(topic!);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  // Layout (PersistentCanvas + TopicPanel) renders everything visual.
  return null;
}