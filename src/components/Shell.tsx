// Shell — top nav, footer (maintenance signal), and shared primitives:
// CompassRose, FieldMark, TopicSwatch, TopicChip, StageBadge, SignalFlag, PageHeader.

import type { CSSProperties, ReactNode } from "react";
import { findTopic } from "../data";
import type { Body, SignalKind, Topic } from "../data";

export type SurfaceId = "issues" | "calendar" | "orient";
export type Tone = "connector" | "opinionated";

// Tiny compass rose (decorative, top-left of header)
export function CompassRose({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
      <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
      <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      <path d="M12 1.5 L13.2 12 L12 22.5 L10.8 12 Z" fill="currentColor" opacity="0.9" />
      <path d="M1.5 12 L12 10.8 L22.5 12 L12 13.2 Z" fill="currentColor" opacity="0.45" />
      <circle cx="12" cy="12" r="0.9" fill="currentColor" />
      <text x="12" y="3.4" textAnchor="middle" fontSize="2.6" fontFamily="var(--mono)" fill="currentColor" opacity="0.7">
        N
      </text>
    </svg>
  );
}

// Field-mark — the colored letter-square used as a body marker on the legend.
export function FieldMark({ body, size = 22 }: { body: Body; size?: number }) {
  const t = findTopic(body.topics[0]);
  return (
    <span
      className="field-mark"
      style={{
        width: size,
        height: size,
        background: t ? t.color : "var(--ink-2)",
        fontSize: size * 0.42,
      }}
    >
      {body.short.slice(0, 3)}
    </span>
  );
}

export function TopicSwatch({ topic, size = 8 }: { topic: Topic; size?: number }) {
  return <span className="swatch" style={{ width: size, height: size, background: topic.color }} />;
}

export function TopicChip({
  topic,
  active,
  onClick,
  sm = false,
}: {
  topic: Topic;
  active: boolean;
  onClick: () => void;
  sm?: boolean;
}) {
  return (
    <button
      type="button"
      className="chip"
      data-active={active ? "true" : "false"}
      onClick={onClick}
      style={{
        fontSize: sm ? 10 : 11,
        height: sm ? 22 : 24,
        padding: sm ? "0 8px" : "0 10px",
      }}
    >
      <TopicSwatch topic={topic} />
      <span style={{ letterSpacing: "0.02em" }}>{topic.label}</span>
    </button>
  );
}

export function StageBadge({ stage, urgent }: { stage: string; urgent?: boolean }) {
  return (
    <span
      className="pill"
      style={{
        color: urgent ? "var(--flag)" : "var(--ink-2)",
        borderColor: urgent ? "var(--flag)" : "var(--rule-soft)",
        background: urgent ? "var(--flag-bg)" : "var(--paper-2)",
      }}
    >
      {stage}
    </span>
  );
}

const SIGNALS: Record<SignalKind, { label: string; icon: string }> = {
  "high-input":       { label: "High public input",            icon: "◉" },
  "low-input":        { label: "Low public input so far",      icon: "◌" },
  underrepresented:   { label: "Underrepresented voices",      icon: "△" },
  rushed:             { label: "Short comment window",         icon: "⏵" },
  "long-agenda":      { label: "Long agenda — could run late", icon: "⏴" },
  "no-comment":       { label: "No public comment scheduled",  icon: "✕" },
  "field-session":    { label: "On-site / field session",      icon: "⛰" },
};

export function SignalFlag({ kind }: { kind: SignalKind | null | undefined }) {
  if (!kind) return null;
  const m = SIGNALS[kind];
  if (!m) return null;
  return (
    <span className="flag">
      <span aria-hidden="true" style={{ fontSize: 11, opacity: 0.85 }}>{m.icon}</span>
      <span>{m.label}</span>
    </span>
  );
}

// Page header used at the top of each desktop surface.
export function PageHeader({
  folio,
  kana,
  title,
  subtitle,
  right,
}: {
  folio: string;
  kana: string;
  title: ReactNode;
  subtitle?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24, marginBottom: 18 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="smallcap" style={{ marginBottom: 8 }}>
          <span style={{ color: "var(--ink-3)" }}>{folio}</span>
          <span style={{ margin: "0 8px", color: "var(--rule)" }}>·</span>
          <span>{kana}</span>
        </div>
        <h1 style={{ fontSize: 38, margin: 0, lineHeight: 1.05, letterSpacing: "-0.022em" }}>{title}</h1>
        {subtitle ? <div className="margin-note" style={{ marginTop: 8, maxWidth: 520 }}>{subtitle}</div> : null}
      </div>
      {right}
    </div>
  );
}

// Top nav (desktop). Includes the tone toggle.
export function TopNav({
  surface,
  onSurface,
  tone,
  onToneChange,
}: {
  surface: SurfaceId;
  onSurface: (id: SurfaceId) => void;
  tone: Tone;
  onToneChange: (t: Tone) => void;
}) {
  const tabs: { id: SurfaceId; label: string; hint: string }[] = [
    { id: "issues",   label: "Issues",      hint: "I" },
    { id: "calendar", label: "This Week",   hint: "II" },
    { id: "orient",   label: "Orientation", hint: "III" },
  ];

  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "14px 28px 12px",
        borderBottom: "1px solid var(--rule-soft)",
        background: "var(--paper)",
        position: "sticky",
        top: 0,
        zIndex: 5,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, flex: "0 0 auto" }}>
        <CompassRose size={26} />
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <span style={{ fontFamily: "var(--serif)", fontSize: 19, letterSpacing: "-0.012em", fontWeight: 500 }}>
            Boulder Civic Map
          </span>
          <span
            className="mono"
            style={{ fontSize: 9.5, color: "var(--ink-3)", marginTop: 4, letterSpacing: "0.12em", textTransform: "uppercase" }}
          >
            A map of maps · v0.3 sketch
          </span>
        </div>
      </div>

      <nav style={{ display: "flex", gap: 2, marginLeft: 24 }}>
        {tabs.map((t) => {
          const active = surface === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSurface(t.id)}
              style={{
                background: "transparent",
                border: 0,
                padding: "8px 14px 9px",
                fontFamily: "var(--sans)",
                fontSize: 13.5,
                fontWeight: active ? 600 : 500,
                color: active ? "var(--ink)" : "var(--ink-2)",
                cursor: "pointer",
                position: "relative",
                borderBottom: active ? "2px solid var(--ink)" : "2px solid transparent",
                marginBottom: -13,
              }}
            >
              <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--ink-3)", marginRight: 8 }}>{t.hint}</span>
              {t.label}
            </button>
          );
        })}
      </nav>

      <div style={{ flex: 1 }} />

      <ToneToggle tone={tone} onChange={onToneChange} />

      <div
        className="mono"
        style={{ fontSize: 11, color: "var(--ink-3)", display: "flex", gap: 14, alignItems: "center" }}
      >
        <span style={{ width: 1, height: 14, background: "var(--rule-soft)" }} />
        <span>40.0150°N · 105.2705°W</span>
        <span style={{ width: 1, height: 14, background: "var(--rule-soft)" }} />
        <span>Mon · May 18, 2026</span>
      </div>
    </header>
  );
}

// Inline tone switcher — small mono segmented control.
export function ToneToggle({
  tone,
  onChange,
  compact = false,
}: {
  tone: Tone;
  onChange: (t: Tone) => void;
  compact?: boolean;
}) {
  const items: { id: Tone; label: string }[] = [
    { id: "connector",  label: "Connector" },
    { id: "opinionated", label: "Opinionated" },
  ];
  return (
    <div
      role="radiogroup"
      aria-label="Tone"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0,
        border: "1px solid var(--rule-soft)",
        borderRadius: 999,
        padding: 2,
        background: "var(--paper-2)",
      }}
    >
      {items.map((it) => {
        const active = tone === it.id;
        return (
          <button
            key={it.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(it.id)}
            style={{
              background: active ? "var(--ink)" : "transparent",
              color: active ? "var(--paper)" : "var(--ink-2)",
              border: 0,
              borderRadius: 999,
              padding: compact ? "3px 9px" : "4px 11px",
              fontFamily: "var(--mono)",
              fontSize: compact ? 10 : 10.5,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              fontWeight: active ? 600 : 500,
              cursor: "pointer",
            }}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

// Mobile top minibar
export function MobileTopBar({ surface, tone, onToneChange }: { surface: SurfaceId; tone: Tone; onToneChange: (t: Tone) => void }) {
  const title = ({ issues: "Issues", calendar: "This Week", orient: "Orientation" } as const)[surface];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        padding: "14px 18px 10px",
        borderBottom: "1px solid var(--rule-soft)",
        background: "var(--paper)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
        <CompassRose size={20} />
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1, minWidth: 0 }}>
          <span style={{ fontFamily: "var(--serif)", fontSize: 15, fontWeight: 500 }}>{title}</span>
          <span
            className="mono"
            style={{ fontSize: 8.5, color: "var(--ink-3)", marginTop: 3, letterSpacing: "0.14em", textTransform: "uppercase" }}
          >
            Boulder Civic Map
          </span>
        </div>
      </div>
      <ToneToggle tone={tone} onChange={onToneChange} compact />
    </div>
  );
}

// Mobile bottom tab bar
export function MobileTabBar({ surface, onSurface }: { surface: SurfaceId; onSurface: (id: SurfaceId) => void }) {
  const tabs: { id: SurfaceId; label: string; glyph: string }[] = [
    { id: "issues",   label: "Issues", glyph: "⌖" },
    { id: "calendar", label: "Week",   glyph: "▤" },
    { id: "orient",   label: "Map",    glyph: "✦" },
  ];
  return (
    <div
      style={{
        borderTop: "1px solid var(--rule-soft)",
        background: "var(--paper)",
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        paddingBottom: 4,
      }}
    >
      {tabs.map((t) => {
        const active = surface === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onSurface(t.id)}
            style={{
              background: "transparent",
              border: 0,
              padding: "10px 6px 12px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
              alignItems: "center",
              fontFamily: "var(--sans)",
              cursor: "pointer",
              color: active ? "var(--ink)" : "var(--ink-3)",
              borderTop: active ? "2px solid var(--ink)" : "2px solid transparent",
              marginTop: -1,
            }}
          >
            <span style={{ fontSize: 16, lineHeight: 1 }}>{t.glyph}</span>
            <span style={{ fontSize: 11, fontWeight: active ? 600 : 500 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// Maintenance footer — bakes in "who maintains the map" and updated-at.
export function MaintenanceFooter({ mode, condensed = false }: { mode: "desktop" | "mobile"; condensed?: boolean }) {
  const baseStyle: CSSProperties = {
    borderTop: "1px solid var(--rule-soft)",
    background: "var(--paper-2)",
    padding: mode === "mobile" ? "14px 18px 16px" : "18px 28px 22px",
    display: "flex",
    alignItems: "flex-start",
    gap: 24,
    justifyContent: "space-between",
    flexWrap: "wrap",
    fontFamily: "var(--mono)",
    fontSize: 10.5,
    letterSpacing: "0.04em",
    color: "var(--ink-3)",
  };
  return (
    <footer style={baseStyle}>
      <div style={{ display: "flex", gap: condensed ? 14 : 26, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div>
          <div className="smallcap" style={{ fontSize: 9.5, marginBottom: 4 }}>Curated by</div>
          <div style={{ color: "var(--ink-2)" }}>
            Civic Loop · vol. <span style={{ color: "var(--ink)" }}>3</span>
          </div>
        </div>
        <div>
          <div className="smallcap" style={{ fontSize: 9.5, marginBottom: 4 }}>Sourced from</div>
          <div style={{ color: "var(--ink-2)" }}>bouldercolorado.gov · open meetings feed · BRL</div>
        </div>
        <div>
          <div className="smallcap" style={{ fontSize: 9.5, marginBottom: 4 }}>Updated</div>
          <div style={{ color: "var(--ink-2)" }}>
            May 18 · 7:14 AM <span style={{ color: "var(--ink-3)" }}>(by hand · M. Solnit)</span>
          </div>
        </div>
        {mode !== "mobile" && (
          <div style={{ maxWidth: 260 }}>
            <div className="smallcap" style={{ fontSize: 9.5, marginBottom: 4 }}>What this is</div>
            <div
              style={{
                color: "var(--ink-2)",
                fontFamily: "var(--serif)",
                fontStyle: "italic",
                fontSize: 11.5,
                letterSpacing: 0,
                textTransform: "none",
              }}
            >
              Connective tissue between residents and the existing civic system. Not a primary source.
            </div>
          </div>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, fontSize: 9.5 }}>
        <span className="smallcap">Folio 2026 / 21</span>
        <span style={{ color: "var(--ink-3)" }}>Public · CC BY 4.0</span>
      </div>
    </footer>
  );
}
