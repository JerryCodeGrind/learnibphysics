import type { Metadata } from "next";
import "@/app/globals.css";
import "katex/dist/katex.min.css";
import { SolarProvider } from "@/app/SolarContext";
import PersistentCanvas from "@/app/PersistentCanvas";
import TopicPanel from "@/app/TopicPanel";
import HomeScene from "@/app/HomeScene";

export const metadata: Metadata = {
  title: "IB Physics",
  description: "Navigate the cosmos to explore every IB Physics topic.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SolarProvider>
          <PersistentCanvas />
          <TopicPanel />
          <HomeScene />
          {children}
        </SolarProvider>
      </body>
    </html>
  );
}
