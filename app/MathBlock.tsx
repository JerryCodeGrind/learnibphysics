"use client";
import { useEffect, useRef } from "react";
import katex from "katex";

export function MathBlock({ latex }: { latex: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (ref.current) {
      katex.render(latex, ref.current, { displayMode: true, throwOnError: false });
    }
  }, [latex]);
  return <span ref={ref} className="study-formula-math" />;
}
