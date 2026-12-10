"use client";

import { Hand, BookOpen } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CameraPlayground } from "./camera-playground";

const mobileQuery = "(max-width: 700px)";
function subscribeMobile(callback: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function PlaygroundTabs() {
  const isMobile = useSyncExternalStore(subscribeMobile, () => window.matchMedia(mobileQuery).matches, () => false);
  const [chosenTab, setTab] = useState<string | null>(null);
  const tab = chosenTab ?? (isMobile ? "notebook" : "catch");
  return (
    <Tabs
      value={tab}
      onValueChange={setTab}
      className="playground-tabs"
      activationMode="manual"
    >
      <TabsList
        className="playground-tab-list"
        aria-label="Choose an experiment"
      >
        <TabsTrigger value="catch">
          <Hand aria-hidden="true" /> Catch me if you can!
        </TabsTrigger>
        <TabsTrigger value="notebook">
          <BookOpen aria-hidden="true" /> Enchanted Notebook
        </TabsTrigger>
      </TabsList>
      <TabsContent value="catch">
        {tab === "catch" && <CameraPlayground />}
      </TabsContent>
      <TabsContent value="notebook">
        {tab === "notebook" && (
          <section
            className="notebook-embed-card"
            aria-label="Enchanted Notebook"
          >
            <div className="notebook-embed-heading">
              <div>
                <h3>Open the notebook.</h3>
                <p>Write, draw, and see what it says back.</p>
              </div>
              <a
                href="https://enchanted-notebook.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                Open full version ↗
              </a>
            </div>
            <div className="notebook-paper-frame">
              <iframe
                title="The Enchanted Notebook"
                src="https://enchanted-notebook.vercel.app/"
                className="notebook-embed-frame"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </section>
        )}
      </TabsContent>
    </Tabs>
  );
}
