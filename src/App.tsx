// Boulder Civic Map — root app. Wires shell + 3 surfaces, picks layout from viewport.

import { useCallback, useEffect, useState } from "react";
import {
  MaintenanceFooter,
  MobileTabBar,
  MobileTopBar,
  TopNav,
} from "./components/Shell";
import type { SurfaceId, Tone } from "./components/Shell";
import { findBody } from "./data";
import type { TopicId } from "./data";
import { ViewCalendar } from "./views/Calendar";
import { ViewIssues } from "./views/Issues";
import { ViewOrientation } from "./views/Orientation";

const MOBILE_BREAKPOINT = 720;

function useIsMobile(): boolean {
  const get = () =>
    typeof window === "undefined" ? false : window.innerWidth < MOBILE_BREAKPOINT;
  const [isMobile, setIsMobile] = useState<boolean>(get);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return isMobile;
}

export default function App() {
  const isMobile = useIsMobile();
  const mode: "desktop" | "mobile" = isMobile ? "mobile" : "desktop";

  const [surface, setSurface] = useState<SurfaceId>("issues");
  const [tone, setTone] = useState<Tone>("connector");
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<TopicId | null>(null);

  const onSurface = useCallback((id: SurfaceId) => {
    setSurface(id);
    if (id !== "issues") setSelectedIssue(null);
  }, []);

  const onPickIssue = useCallback((id: string) => {
    setSurface("issues");
    setSelectedIssue(id);
  }, []);

  const onPickBody = useCallback((id: string) => {
    const b = findBody(id);
    if (b) setSelectedTopic(b.topics[0]);
    setSurface("issues");
    setSelectedIssue(null);
  }, []);

  const body = (
    <>
      {surface === "issues" && (
        <ViewIssues
          tone={tone}
          mode={mode}
          selectedIssue={selectedIssue}
          setSelectedIssue={setSelectedIssue}
          selectedTopic={selectedTopic}
          setSelectedTopic={setSelectedTopic}
        />
      )}
      {surface === "calendar" && (
        <ViewCalendar
          tone={tone}
          mode={mode}
          onPickIssue={onPickIssue}
          selectedTopic={selectedTopic}
          setSelectedTopic={setSelectedTopic}
        />
      )}
      {surface === "orient" && (
        <ViewOrientation
          tone={tone}
          mode={mode}
          onPickBody={onPickBody}
          onPickIssue={() => setSurface("issues")}
        />
      )}
    </>
  );

  if (mode === "mobile") {
    return (
      <div
        className="civic"
        style={{
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
          background: "var(--paper)",
        }}
      >
        <MobileTopBar surface={surface} tone={tone} onToneChange={setTone} />
        <div className="scroll" style={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
          {body}
          <MaintenanceFooter mode="mobile" condensed />
        </div>
        <MobileTabBar surface={surface} onSurface={onSurface} />
      </div>
    );
  }

  return (
    <div
      className="civic"
      style={{
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        background: "var(--paper)",
      }}
    >
      <TopNav surface={surface} onSurface={onSurface} tone={tone} onToneChange={setTone} />
      <div className="scroll" style={{ flex: 1, overflow: "auto", position: "relative" }}>
        {body}
        <MaintenanceFooter mode="desktop" />
      </div>
    </div>
  );
}
