import type { Metadata } from "next";
import "@/app/globals.css";
import { SolarProvider } from "@/app/SolarContext";
import PersistentCanvas from "@/app/PersistentCanvas";
import TopicPanel from "@/app/TopicPanel";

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
          {children}
        </SolarProvider>
      </body>
    </html>
  );
}