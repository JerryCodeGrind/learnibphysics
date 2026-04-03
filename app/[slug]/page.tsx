"use client";
import { use, useEffect } from "react";
import { useSolar, TOPICS } from "@/app/SolarContext";
import { notFound } from "next/navigation";

export default function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { setActiveTopic, activeTopic, loadingDone } = useSolar();

  const topic = TOPICS.find(t => t.slug === slug);
  if (!topic) notFound();

  useEffect(() => {
    // Direct URL: SolarContext handles the animation via notifyLoadingComplete.
    // Client-side nav: loadingDone is already true, so we trigger here.
    if (!loadingDone) return;
    if (activeTopic?.slug !== slug) {
      setActiveTopic(topic!);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, loadingDone]);

  return null;
}
