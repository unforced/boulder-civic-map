// Orientation view — the "map of maps". A field-guide legend of all civic bodies.

import { BODIES, findTopic, TOPICS } from "../data";
import type { Body, TopicId } from "../data";
import { FieldMark, PageHeader, SignalFlag } from "../components/Shell";
import type { Tone } from "../components/Shell";

interface Props {
  tone: Tone;
  mode: "desktop" | "mobile";
  onPickBody: (id: string) => void;
  onPickIssue: (id: string | null) => void;
}

export function ViewOrientation(props: Props) {
  return props.mode === "mobile" ? <OrientMobile {...props} /> : <OrientDesktop {...props} />;
}

function OrientDesktop({ tone, onPickBody, onPickIssue }: Props) {
  const council = BODIES.find((b) => b.id === "council")!;
  const boards = BODIES.filter((b) => b.id !== "council");

  return (
    <div style={{ padding: "28px 28px 40px", position: "relative" }}>
      <PageHeader
        folio="Folio III"
        kana="Orientation"
        title="How Boulder's civic system fits together."
        subtitle={
          <>
            A working sketch of the bodies that make decisions, what each one is for, and where they meet. Use this as
            a legend — the issues and the calendar are the territory.
          </>
        }
        right={
          <div
            className="mono"
            style={{
              fontSize: 10.5,
              color: "var(--ink-3)",
              textAlign: "right",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <div className="smallcap">Total bodies</div>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: 36,
                color: "var(--ink)",
                lineHeight: 1,
                fontWeight: 500,
              }}
            >
              {BODIES.length}
            </div>
            <div style={{ marginTop: 6 }}>
              {BODIES.reduce((s, b) => s + b.seats, 0)} seats · {BODIES.reduce((s, b) => s + b.vacant, 0)} vacant
            </div>
          </div>
        }
      />

      {/* Topic legend strip */}
      <div style={{ marginTop: 28, marginBottom: 28 }}>
        <div className="legend-rule" style={{ marginBottom: 14 }}>
          <span>The six topics</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14 }}>
          {TOPICS.map((t) => {
            const count = BODIES.filter((b) => b.topics.includes(t.id)).length;
            return (
              <div key={t.id} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ height: 6, background: t.color, borderRadius: 1 }} />
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 6 }}>
                  <span style={{ fontFamily: "var(--serif)", fontSize: 17, letterSpacing: "-0.01em" }}>{t.label}</span>
                  <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>{count} bodies</span>
                </div>
                <span
                  className="mono"
                  style={{
                    fontSize: 9.5,
                    color: "var(--ink-3)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  {t.glyph} · {topicDescriptor(t.id)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Council, the legislative anchor */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: 36,
          marginBottom: 36,
          alignItems: "start",
        }}
      >
        <div>
          <div className="legend-rule" style={{ marginBottom: 14 }}>
            <span>The legislative anchor</span>
          </div>
          <h2 style={{ fontSize: 30, margin: 0, letterSpacing: "-0.02em" }}>City Council</h2>
          <p className="margin-note" style={{ marginTop: 10, maxWidth: 540 }}>
            Boulder's nine elected members. The body where every other board's recommendation can ultimately land — and
            where the ordinance is written. Reading the council's agenda each week is the single most reliable way to
            keep your bearings.
          </p>
          <div style={{ display: "flex", gap: 18, marginTop: 18, flexWrap: "wrap" }}>
            <Fact label="Meets" value={council.meets} />
            <Fact label="Cadence" value={council.cadence} />
            <Fact label="Seats" value={`${council.seats} elected`} />
            <Fact label="Public comment" value="Every meeting · sign up day-of" />
          </div>
          {tone === "opinionated" && (
            <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <SignalFlag kind="long-agenda" />
              <span className="margin-note" style={{ fontSize: 12.5 }}>
                4 of the last 6 meetings have run past 11 PM.
              </span>
            </div>
          )}
        </div>
        <CouncilConstellation />
      </div>

      {/* Boards & commissions grid */}
      <div style={{ marginBottom: 22 }}>
        <div className="legend-rule" style={{ marginBottom: 18 }}>
          <span>Boards &amp; commissions — {boards.length} bodies</span>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 0,
            borderTop: "1px solid var(--rule-soft)",
            borderLeft: "1px solid var(--rule-soft)",
          }}
        >
          {boards.map((b) => (
            <BodyCard key={b.id} body={b} tone={tone} onClick={() => onPickBody(b.id)} />
          ))}
        </div>
      </div>

      {/* Hand-drawn margin note */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 36,
          marginTop: 36,
          alignItems: "start",
          padding: "22px 24px",
          background: "var(--paper-2)",
          border: "1px solid var(--rule-soft)",
          borderRadius: 4,
        }}
      >
        <div>
          <div className="smallcap" style={{ marginBottom: 8 }}>A note on what's missing</div>
          <p className="margin-note" style={{ margin: 0, fontSize: 14 }}>
            This v1 covers City Council and the eleven primary boards &amp; commissions. <em>Not</em> here yet: county
            commissioners, RTD, BVSD, the housing authority, the chamber, neighborhood associations. Boundary still
            being drawn — say what you'd add.
          </p>
        </div>
        <div>
          <div className="smallcap" style={{ marginBottom: 8 }}>How to read this map</div>
          <p className="margin-note" style={{ margin: 0, fontSize: 14 }}>
            Each body is a doorway. The color-keyed bar on each card shows which topics that body touches — start there
            if you know your issue, or jump to{" "}
            <button type="button" className="link" onClick={() => onPickIssue(null)}>
              Issues
            </button>{" "}
            to begin with the thing you care about.
          </p>
        </div>
      </div>
    </div>
  );
}

function topicDescriptor(id: TopicId): string {
  return ({
    housing: "zoning · rent · supply",
    transport: "streets · transit · bikes",
    openspace: "OSMP · trails · land",
    climate: "energy · water · waste",
    safety: "police · fire · response",
    arts: "library · arts · culture",
  } as const)[id];
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 110 }}>
      <span className="smallcap">{label}</span>
      <span className="mono" style={{ fontSize: 12.5, color: "var(--ink)" }}>{value}</span>
    </div>
  );
}

// Compact diagram: council node at the centre, topic spokes around it.
function CouncilConstellation() {
  return (
    <div
      style={{
        padding: 20,
        background: "var(--paper-2)",
        border: "1px solid var(--rule-soft)",
        borderRadius: 4,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="smallcap" style={{ marginBottom: 12 }}>Council jurisdiction</div>
      <svg viewBox="0 0 320 240" style={{ width: "100%", height: 200, display: "block" }}>
        {[40, 65, 90, 115].map((r, i) => (
          <circle
            key={i}
            cx="160"
            cy="120"
            r={r}
            fill="none"
            stroke="var(--rule)"
            strokeOpacity={0.4 - i * 0.06}
            strokeWidth="0.6"
          />
        ))}
        {TOPICS.map((t, i) => {
          const angle = (i / TOPICS.length) * Math.PI * 2 - Math.PI / 2;
          const x = 160 + Math.cos(angle) * 100;
          const y = 120 + Math.sin(angle) * 75;
          return (
            <g key={t.id}>
              <line x1="160" y1="120" x2={x} y2={y} stroke={t.color} strokeWidth="0.7" opacity="0.55" />
              <circle cx={x} cy={y} r="14" fill={t.bg} stroke={t.color} strokeWidth="0.8" />
              <text
                x={x}
                y={y + 1}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="7"
                fontFamily="var(--mono)"
                fill={t.color}
                letterSpacing="0.04em"
              >
                {t.glyph}
              </text>
            </g>
          );
        })}
        <circle cx="160" cy="120" r="28" fill="var(--paper)" stroke="var(--ink)" strokeWidth="0.8" />
        <text x="160" y="116" textAnchor="middle" fontFamily="var(--serif)" fontSize="12" fill="var(--ink)" fontStyle="italic">
          City
        </text>
        <text x="160" y="129" textAnchor="middle" fontFamily="var(--serif)" fontSize="12" fill="var(--ink)" fontStyle="italic">
          Council
        </text>
      </svg>
      <div
        className="mono"
        style={{
          fontSize: 9.5,
          color: "var(--ink-3)",
          marginTop: 10,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>Hub view</span>
        <span>9 elected · 6 topics</span>
      </div>
    </div>
  );
}

function BodyCard({ body, tone, onClick }: { body: Body; tone: Tone; onClick: () => void }) {
  const topics = body.topics.map((id) => findTopic(id)!).filter(Boolean);
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        textAlign: "left",
        background: "var(--paper)",
        border: 0,
        borderRight: "1px solid var(--rule-soft)",
        borderBottom: "1px solid var(--rule-soft)",
        padding: "18px 18px 16px",
        cursor: "pointer",
        position: "relative",
        fontFamily: "var(--sans)",
        color: "var(--ink)",
        transition: "background .12s",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "var(--paper-2)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "var(--paper)")}
    >
      {/* topic spectrum top stripe */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, display: "flex" }}>
        {topics.map((t) => (
          <div key={t.id} style={{ flex: 1, background: t.color }} />
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
        <FieldMark body={body} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: "var(--serif)",
              fontSize: 17,
              lineHeight: 1.2,
              fontWeight: 500,
              letterSpacing: "-0.01em",
            }}
          >
            {body.name}
          </div>
          <div
            className="mono"
            style={{
              fontSize: 10,
              color: "var(--ink-3)",
              marginTop: 4,
              letterSpacing: "0.10em",
              textTransform: "uppercase",
            }}
          >
            {body.kind} · {body.seats} seat{body.seats === 1 ? "" : "s"}
            {body.vacant > 0 && ` · ${body.vacant} vacant`}
          </div>
        </div>
      </div>
      <div className="mono" style={{ fontSize: 11.5, color: "var(--ink-2)" }}>{body.meets}</div>
      <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)" }}>{body.room}</div>
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: "auto" }}>
        {topics.map((t) => (
          <span
            key={t.id}
            style={{
              fontFamily: "var(--mono)",
              fontSize: 9.5,
              letterSpacing: "0.06em",
              padding: "2px 6px",
              background: t.bg,
              color: t.color,
              borderRadius: 2,
            }}
          >
            {t.label}
          </span>
        ))}
      </div>
      {tone === "opinionated" && body.vacant >= 2 && (
        <div style={{ marginTop: 4 }}>
          <SignalFlag kind="underrepresented" />
        </div>
      )}
    </button>
  );
}

// ─── Mobile ─────────────────────────────────────────────────────────
function OrientMobile({ tone, onPickBody }: Props) {
  return (
    <div style={{ padding: "16px 18px 22px" }}>
      <div className="smallcap" style={{ marginBottom: 6 }}>Folio III · Orientation</div>
      <h1
        style={{
          fontFamily: "var(--serif)",
          fontSize: 26,
          margin: 0,
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
          fontWeight: 500,
        }}
      >
        How Boulder's civic system fits together.
      </h1>
      <p className="margin-note" style={{ marginTop: 8, fontSize: 13.5 }}>
        A working sketch of the bodies that make decisions, and where each one meets. Tap a card to see what it's
        deciding.
      </p>

      <div className="legend-rule" style={{ margin: "18px 0 12px" }}>
        <span>Topics covered</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
        {TOPICS.map((t) => (
          <div key={t.id} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ height: 5, background: t.color, borderRadius: 1 }} />
            <span style={{ fontFamily: "var(--serif)", fontSize: 14 }}>{t.label}</span>
            <span
              className="mono"
              style={{
                fontSize: 9,
                color: "var(--ink-3)",
                letterSpacing: "0.10em",
                textTransform: "uppercase",
              }}
            >
              {BODIES.filter((b) => b.topics.includes(t.id)).length} bodies
            </span>
          </div>
        ))}
      </div>

      <div className="legend-rule" style={{ margin: "20px 0 12px" }}>
        <span>City Council</span>
      </div>
      <div className="card" style={{ padding: 14 }}>
        <h3 style={{ margin: 0, fontFamily: "var(--serif)", fontSize: 18, fontWeight: 500 }}>
          The legislative anchor.
        </h3>
        <p className="margin-note" style={{ fontSize: 12.5, margin: "6px 0 10px" }}>
          Nine elected members. Where every recommendation eventually lands and ordinances get written.
        </p>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-2)" }}>
          Tue · 6:00 PM · Council Chambers
        </div>
        {tone === "opinionated" && (
          <div style={{ marginTop: 8 }}>
            <SignalFlag kind="long-agenda" />
          </div>
        )}
      </div>

      <div className="legend-rule" style={{ margin: "20px 0 12px" }}>
        <span>Boards &amp; commissions</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {BODIES.filter((b) => b.id !== "council").map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => onPickBody(b.id)}
            style={{
              textAlign: "left",
              background: "var(--paper)",
              border: "1px solid var(--rule-soft)",
              borderRadius: 4,
              padding: 12,
              cursor: "pointer",
              position: "relative",
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
            }}
          >
            <FieldMark body={b} size={28} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 15.5,
                  fontWeight: 500,
                  letterSpacing: "-0.005em",
                }}
              >
                {b.name}
              </div>
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  color: "var(--ink-3)",
                  marginTop: 3,
                  letterSpacing: "0.08em",
                }}
              >
                {b.kind.toUpperCase()} · {b.seats} SEATS{b.vacant ? ` · ${b.vacant} VAC` : ""}
              </div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 6 }}>{b.meets}</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 8 }}>
                {b.topics.map((id) => findTopic(id)!).map((t) => (
                  <span
                    key={t.id}
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: 9,
                      letterSpacing: "0.06em",
                      padding: "2px 5px",
                      background: t.bg,
                      color: t.color,
                      borderRadius: 2,
                    }}
                  >
                    {t.label}
                  </span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
