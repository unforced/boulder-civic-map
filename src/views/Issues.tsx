// Issue-first routing view — the primary surface.

import { useMemo } from "react";
import {
  findBody,
  findIssue,
  findTopic,
  ISSUES,
  TOPICS,
} from "../data";
import type { Issue, TopicId } from "../data";
import {
  CompassRose,
  FieldMark,
  PageHeader,
  SignalFlag,
  StageBadge,
  TopicSwatch,
} from "../components/Shell";
import type { Tone } from "../components/Shell";

interface SharedProps {
  tone: Tone;
  mode: "desktop" | "mobile";
  selectedIssue: string | null;
  setSelectedIssue: (id: string | null) => void;
  selectedTopic: TopicId | null;
  setSelectedTopic: (id: TopicId | null) => void;
}

export function ViewIssues(props: SharedProps) {
  return props.mode === "mobile" ? <IssuesMobile {...props} /> : <IssuesDesktop {...props} />;
}

function IssuesDesktop({ tone, selectedIssue, setSelectedIssue, selectedTopic, setSelectedTopic }: SharedProps) {
  const filtered = useMemo(
    () =>
      selectedTopic
        ? ISSUES.filter((i) => i.topic === selectedTopic || i.crossTopics.includes(selectedTopic))
        : ISSUES,
    [selectedTopic],
  );
  const issueObj = selectedIssue ? findIssue(selectedIssue) ?? null : null;

  return (
    <div style={{ padding: "28px 28px 40px" }}>
      <PageHeader
        folio="Folio I"
        kana="Issue-first routing"
        title={
          <span>
            Start with what you care about.
            <br />
            <em style={{ color: "var(--ink-2)" }}>Find the right doorway.</em>
          </span>
        }
        subtitle="Pick a topic to see what's being decided, when you can weigh in, and what's already been said. Or scan the full list."
        right={
          <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", textAlign: "right" }}>
            <div className="smallcap">Active issues</div>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: 36,
                color: "var(--ink)",
                lineHeight: 1,
                fontWeight: 500,
                marginTop: 4,
              }}
            >
              {ISSUES.length}
            </div>
            <div style={{ marginTop: 4 }}>across {new Set(ISSUES.flatMap((i) => i.bodies)).size} bodies</div>
          </div>
        }
      />

      {/* Topic chooser */}
      <div style={{ marginTop: 26, marginBottom: 22 }}>
        <div className="legend-rule" style={{ marginBottom: 14 }}>
          <span>Choose your topic</span>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            type="button"
            className="chip"
            data-active={!selectedTopic ? "true" : "false"}
            onClick={() => setSelectedTopic(null)}
          >
            All topics
          </button>
          {TOPICS.map((t) => {
            const count = ISSUES.filter((i) => i.topic === t.id || i.crossTopics.includes(t.id)).length;
            return (
              <button
                key={t.id}
                type="button"
                className="chip"
                data-active={selectedTopic === t.id ? "true" : "false"}
                onClick={() => setSelectedTopic(t.id)}
              >
                <TopicSwatch topic={t} />
                <span>{t.label}</span>
                <span style={{ color: "inherit", opacity: 0.55, marginLeft: 2 }}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Split: list left | detail right */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 24, alignItems: "start" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <span className="smallcap">{filtered.length} {filtered.length === 1 ? "issue" : "issues"}</span>
            <span
              style={{
                flex: 1,
                height: 1,
                background: "repeating-linear-gradient(90deg, var(--rule) 0 4px, transparent 4px 7px)",
              }}
            />
            <span className="smallcap" style={{ color: "var(--ink-3)" }}>Sorted · next decision ↑</span>
          </div>

          <div style={{ borderTop: "1px solid var(--rule)" }}>
            {filtered.map((issue) => (
              <IssueRow
                key={issue.id}
                issue={issue}
                tone={tone}
                active={selectedIssue === issue.id}
                onClick={() => setSelectedIssue(issue.id)}
              />
            ))}
            {filtered.length === 0 && (
              <div className="margin-note" style={{ padding: "30px 16px", textAlign: "center", color: "var(--ink-3)" }}>
                No issues on this topic right now. Try another, or check the calendar.
              </div>
            )}
          </div>
        </div>

        <IssueDetail issue={issueObj} tone={tone} />
      </div>
    </div>
  );
}

function IssueRow({ issue, tone, active, onClick }: { issue: Issue; tone: Tone; active: boolean; onClick: () => void }) {
  const topic = findTopic(issue.topic)!;
  const primary = findBody(issue.primary)!;
  const others = issue.bodies.filter((b) => b !== issue.primary).map((id) => findBody(id)!).filter(Boolean);
  const urgent = issue.commentClosesIn !== null && issue.commentClosesIn <= 7;

  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        textAlign: "left",
        width: "100%",
        background: active ? "var(--paper-2)" : "transparent",
        border: 0,
        borderBottom: "1px solid var(--rule-soft)",
        padding: "18px 16px 18px 18px",
        cursor: "pointer",
        position: "relative",
        display: "grid",
        gridTemplateColumns: "38px 1fr 160px",
        gap: 16,
        color: "var(--ink)",
        fontFamily: "var(--sans)",
        transition: "background .12s",
      }}
      onMouseEnter={(e) => {
        if (!active) e.currentTarget.style.background = "var(--paper-2)";
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.background = "transparent";
      }}
    >
      {/* topic stripe */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: topic.color }} />

      {/* glyph col */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 6, paddingTop: 2 }}>
        <span className="mono" style={{ fontSize: 9, color: topic.color, letterSpacing: "0.12em", fontWeight: 600 }}>
          {topic.glyph}
        </span>
        <FieldMark body={primary} size={26} />
      </div>

      {/* main */}
      <div style={{ minWidth: 0 }}>
        <h3
          style={{
            margin: 0,
            fontFamily: "var(--serif)",
            fontSize: 19,
            fontWeight: 500,
            letterSpacing: "-0.012em",
            lineHeight: 1.18,
          }}
        >
          {issue.title}
        </h3>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6, flexWrap: "wrap" }}>
          <StageBadge stage={issue.stage} urgent={urgent} />
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>
            at <span style={{ color: "var(--ink-2)" }}>{primary.name}</span>
            {others.length > 0 && <span> · also {others.map((o) => o.short).join(" · ")}</span>}
          </span>
        </div>
        <p
          className="margin-note"
          style={{
            margin: "10px 0 0",
            fontSize: 13,
            lineHeight: 1.5,
            color: "var(--ink-2)",
            maxWidth: 560,
          }}
        >
          {issue.summary}
        </p>
        {tone === "opinionated" && issue.signal && (
          <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
            <SignalFlag kind={issue.signal} />
            {issue.signal === "underrepresented" && (
              <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)" }}>
                {issue.publicInputCount} comments · expected ≈ {issue.inputBaseline}
              </span>
            )}
          </div>
        )}
      </div>

      {/* next */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", textAlign: "right", gap: 4 }}>
        <span className="smallcap">{issue.nextLabel}</span>
        <span style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 500, letterSpacing: "-0.01em" }}>
          {issue.nextDate}
        </span>
        {issue.commentClosesIn !== null ? (
          <span className="mono" style={{ fontSize: 10.5, color: urgent ? "var(--flag)" : "var(--ink-3)" }}>
            comment ⤳ <span style={{ color: urgent ? "var(--flag)" : "var(--ink-2)" }}>{issue.commentClosesIn}d left</span>
          </span>
        ) : (
          <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)" }}>no open comment</span>
        )}
      </div>
    </button>
  );
}

function IssueDetail({ issue, tone }: { issue: Issue | null; tone: Tone }) {
  if (!issue) {
    return (
      <aside
        style={{
          background: "var(--paper-2)",
          border: "1px dashed var(--rule)",
          borderRadius: 4,
          padding: 24,
          position: "sticky",
          top: 80,
          minHeight: 320,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: 10,
        }}
      >
        <CompassRose size={36} />
        <div className="smallcap">Pick an issue</div>
        <p className="margin-note" style={{ margin: 0, maxWidth: 240, fontSize: 13 }}>
          Select an issue from the list to see its timeline, the bodies involved, and how to weigh in.
        </p>
      </aside>
    );
  }
  const topic = findTopic(issue.topic)!;
  const primary = findBody(issue.primary)!;
  const others = issue.bodies.filter((b) => b !== issue.primary).map((id) => findBody(id)!).filter(Boolean);
  const urgent = issue.commentClosesIn !== null && issue.commentClosesIn <= 7;

  return (
    <aside
      style={{
        background: "var(--paper)",
        border: "1px solid var(--rule-soft)",
        borderRadius: 4,
        position: "sticky",
        top: 80,
        overflow: "hidden",
      }}
    >
      <div style={{ height: 4, display: "flex" }}>
        <div style={{ flex: 1, background: topic.color }} />
        {issue.crossTopics.map((ct) => {
          const t = findTopic(ct)!;
          return <div key={ct} style={{ flex: 0.4, background: t.color, opacity: 0.7 }} />;
        })}
      </div>
      <div style={{ padding: "18px 20px 6px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <span className="mono" style={{ fontSize: 10, color: topic.color, letterSpacing: "0.14em", fontWeight: 600 }}>
            {topic.glyph}
          </span>
          <span
            className="mono"
            style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.10em", textTransform: "uppercase" }}
          >
            {topic.label}
            {issue.crossTopics.length > 0 &&
              ` · spills into ${issue.crossTopics.map((c) => findTopic(c)!.label).join(", ")}`}
          </span>
        </div>
        <h2
          style={{
            margin: 0,
            fontFamily: "var(--serif)",
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "-0.015em",
            lineHeight: 1.18,
          }}
        >
          {issue.title}
        </h2>
        <p className="margin-note" style={{ margin: "10px 0 14px", fontSize: 13.5 }}>{issue.summary}</p>
      </div>

      {/* Where it lives */}
      <div style={{ padding: "0 20px 14px" }}>
        <div className="smallcap" style={{ marginBottom: 8 }}>Where it lives</div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 12px",
            background: "var(--paper-2)",
            border: "1px solid var(--rule-soft)",
            borderRadius: 3,
          }}
        >
          <FieldMark body={primary} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "var(--serif)", fontSize: 14, fontWeight: 500 }}>
              {primary.name}{" "}
              <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)", marginLeft: 6 }}>
                PRIMARY
              </span>
            </div>
            <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", marginTop: 2 }}>
              {primary.meets}
            </div>
          </div>
        </div>
        {others.length > 0 && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
            {others.map((o) => (
              <span key={o.id} className="pill">
                <FieldMark body={o} size={14} /> <span style={{ marginLeft: 4 }}>{o.name}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Next decision — the hero moment */}
      <div
        style={{
          padding: "16px 20px",
          borderTop: "1px solid var(--rule-soft)",
          borderBottom: "1px solid var(--rule-soft)",
          background: urgent ? "var(--flag-bg)" : "var(--paper-2)",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 16,
          alignItems: "center",
        }}
      >
        <div>
          <div className="smallcap" style={{ color: urgent ? "var(--flag)" : "var(--ink-3)" }}>
            {issue.nextLabel}
          </div>
          <div
            style={{
              fontFamily: "var(--serif)",
              fontSize: 28,
              fontWeight: 500,
              letterSpacing: "-0.015em",
              marginTop: 2,
            }}
          >
            {issue.nextDate}
          </div>
          {issue.commentClosesIn !== null ? (
            <div
              className="mono"
              style={{ fontSize: 11, marginTop: 4, color: urgent ? "var(--flag)" : "var(--ink-2)" }}
            >
              Public comment open · {issue.commentClosesIn}d remaining
            </div>
          ) : (
            <div className="mono" style={{ fontSize: 11, marginTop: 4, color: "var(--ink-3)" }}>
              No public comment scheduled
            </div>
          )}
        </div>
        {issue.commentClosesIn !== null && (
          <button type="button" className="solid">How to comment ↗</button>
        )}
      </div>

      {tone === "opinionated" && issue.signal && (
        <div style={{ padding: "12px 20px", borderBottom: "1px solid var(--rule-soft)" }}>
          <SignalFlag kind={issue.signal} />
          <div className="margin-note" style={{ fontSize: 12, marginTop: 6 }}>{signalExplain(issue)}</div>
        </div>
      )}

      {/* Timeline */}
      <div style={{ padding: "14px 20px 18px" }}>
        <div className="smallcap" style={{ marginBottom: 10 }}>Decision trail</div>
        <ol style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {issue.history.map((h, i) => {
            const b = findBody(h.body)!;
            const last = i === issue.history.length - 1;
            return (
              <li
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "46px 18px 1fr",
                  gap: 8,
                  paddingBottom: last ? 0 : 10,
                  position: "relative",
                }}
              >
                <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", paddingTop: 2 }}>
                  {h.date}
                </span>
                <span style={{ position: "relative" }}>
                  <span
                    style={{
                      position: "absolute",
                      left: 6,
                      top: 4,
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: h.upcoming ? "var(--paper)" : "var(--ink)",
                      border: h.upcoming
                        ? `1.5px dashed ${urgent ? "var(--flag)" : "var(--ink-2)"}`
                        : "1.5px solid var(--ink)",
                    }}
                  />
                  {!last && (
                    <span
                      style={{
                        position: "absolute",
                        left: 9,
                        top: 12,
                        width: 1,
                        bottom: -10,
                        background: "var(--rule-soft)",
                      }}
                    />
                  )}
                </span>
                <div>
                  <div
                    style={{
                      fontSize: 12.5,
                      fontFamily: "var(--sans)",
                      color: h.upcoming ? "var(--ink)" : "var(--ink-2)",
                      fontWeight: h.upcoming ? 500 : 400,
                    }}
                  >
                    {h.event}
                    {h.upcoming && (
                      <span
                        className="mono"
                        style={{ fontSize: 9.5, color: "var(--flag)", marginLeft: 6, letterSpacing: "0.1em" }}
                      >
                        UPCOMING
                      </span>
                    )}
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: 10,
                      color: "var(--ink-3)",
                      marginTop: 2,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    {b.short}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* What's been said */}
      <div
        style={{
          padding: "14px 20px 22px",
          borderTop: "1px solid var(--rule-soft)",
          background: "var(--paper-2)",
        }}
      >
        <div className="smallcap" style={{ marginBottom: 8 }}>What's already been said</div>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-2)" }}>
          <span
            style={{
              color: "var(--ink)",
              fontFamily: "var(--serif)",
              fontSize: 22,
              fontWeight: 500,
              fontStyle: "italic",
            }}
          >
            {issue.publicInputCount}
          </span>{" "}
          public comments to date
        </div>
        <div className="margin-note" style={{ fontSize: 12, marginTop: 6 }}>
          Read the full record at <span className="link">city clerk archive ↗</span> or skim a hand-edited digest in the
          next Civic Loop bulletin.
        </div>
      </div>
    </aside>
  );
}

function signalExplain(issue: Issue): string {
  switch (issue.signal) {
    case "high-input":
      return `${issue.publicInputCount} comments — well above the typical ${issue.inputBaseline} for ${findTopic(issue.topic)!.label.toLowerCase()} items. Council reads them all.`;
    case "low-input":
      return `${issue.publicInputCount} comments — below the typical ${issue.inputBaseline}. If you care about this, you'd be one of the loudest voices.`;
    case "underrepresented":
      return `${issue.publicInputCount} comments — far below typical engagement on this kind of decision. The people most affected aren't showing up.`;
    case "rushed":
      return "Comment windows on this item have been tight. Some of the deliberation is happening in executive session.";
    default:
      return "";
  }
}

// ─── Mobile ─────────────────────────────────────────────────────────
function IssuesMobile({ tone, selectedIssue, setSelectedIssue, selectedTopic, setSelectedTopic }: SharedProps) {
  const filtered = selectedTopic
    ? ISSUES.filter((i) => i.topic === selectedTopic || i.crossTopics.includes(selectedTopic))
    : ISSUES;
  const issueObj = selectedIssue ? findIssue(selectedIssue) ?? null : null;

  if (issueObj) {
    return <IssueMobileDetail issue={issueObj} tone={tone} onBack={() => setSelectedIssue(null)} />;
  }

  return (
    <div style={{ padding: "16px 18px 22px" }}>
      <div className="smallcap" style={{ marginBottom: 6 }}>Folio I · Issues</div>
      <h1
        style={{
          fontFamily: "var(--serif)",
          fontSize: 24,
          margin: 0,
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
          fontWeight: 500,
        }}
      >
        Start with what you care about.
      </h1>
      <p className="margin-note" style={{ marginTop: 6, fontSize: 13 }}>
        Tap a topic — or scroll the full list.
      </p>

      <div style={{ marginTop: 16, display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button
          type="button"
          className="chip"
          data-active={!selectedTopic ? "true" : "false"}
          onClick={() => setSelectedTopic(null)}
          style={{ fontSize: 10.5 }}
        >
          All
        </button>
        {TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            className="chip"
            data-active={selectedTopic === t.id ? "true" : "false"}
            onClick={() => setSelectedTopic(t.id)}
            style={{ fontSize: 10.5 }}
          >
            <TopicSwatch topic={t} /> <span>{t.label}</span>
          </button>
        ))}
      </div>

      <div style={{ marginTop: 18, display: "flex", flexDirection: "column" }}>
        {filtered.map((issue) => {
          const topic = findTopic(issue.topic)!;
          const primary = findBody(issue.primary)!;
          const urgent = issue.commentClosesIn !== null && issue.commentClosesIn <= 7;
          return (
            <button
              key={issue.id}
              type="button"
              onClick={() => setSelectedIssue(issue.id)}
              style={{
                textAlign: "left",
                background: "transparent",
                border: 0,
                padding: "14px 0",
                borderBottom: "1px solid var(--rule-soft)",
                position: "relative",
                cursor: "pointer",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: 12,
                fontFamily: "var(--sans)",
                color: "var(--ink)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: -18,
                  top: 0,
                  bottom: 0,
                  width: 3,
                  background: topic.color,
                  opacity: 0.7,
                }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <span
                    className="mono"
                    style={{ fontSize: 9, color: topic.color, letterSpacing: "0.12em", fontWeight: 600 }}
                  >
                    {topic.glyph}
                  </span>
                  <span className="mono" style={{ fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.08em" }}>
                    · {primary.short}
                  </span>
                </div>
                <div style={{ fontFamily: "var(--serif)", fontSize: 15, lineHeight: 1.2, fontWeight: 500 }}>
                  {issue.title}
                </div>
                {tone === "opinionated" && issue.signal && (
                  <div style={{ marginTop: 6 }}>
                    <SignalFlag kind={issue.signal} />
                  </div>
                )}
              </div>
              <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: 2 }}>
                <span className="smallcap" style={{ fontSize: 8.5 }}>
                  {issue.nextLabel.split(" ").slice(0, 2).join(" ")}
                </span>
                <span style={{ fontFamily: "var(--serif)", fontSize: 16, fontWeight: 500 }}>{issue.nextDate}</span>
                {issue.commentClosesIn !== null && (
                  <span
                    className="mono"
                    style={{ fontSize: 9, color: urgent ? "var(--flag)" : "var(--ink-3)" }}
                  >
                    {issue.commentClosesIn}d
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function IssueMobileDetail({ issue, tone, onBack }: { issue: Issue; tone: Tone; onBack: () => void }) {
  const topic = findTopic(issue.topic)!;
  const primary = findBody(issue.primary)!;
  const others = issue.bodies.filter((b) => b !== issue.primary).map((id) => findBody(id)!).filter(Boolean);
  const urgent = issue.commentClosesIn !== null && issue.commentClosesIn <= 7;

  return (
    <div style={{ padding: "0 0 22px" }}>
      <button
        type="button"
        onClick={onBack}
        style={{
          background: "transparent",
          border: 0,
          padding: "8px 18px 14px",
          color: "var(--ink-2)",
          fontFamily: "var(--mono)",
          fontSize: 10.5,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        ← Back to issues
      </button>

      <div style={{ height: 4, background: topic.color, margin: "0 18px" }} />

      <div style={{ padding: "14px 18px 4px" }}>
        <div
          className="mono"
          style={{
            fontSize: 9.5,
            color: topic.color,
            letterSpacing: "0.14em",
            fontWeight: 600,
            marginBottom: 6,
          }}
        >
          {topic.glyph} · {topic.label.toUpperCase()}
        </div>
        <h2
          style={{
            margin: 0,
            fontFamily: "var(--serif)",
            fontSize: 20,
            fontWeight: 500,
            letterSpacing: "-0.015em",
            lineHeight: 1.18,
          }}
        >
          {issue.title}
        </h2>
        <p className="margin-note" style={{ margin: "8px 0 12px", fontSize: 13 }}>{issue.summary}</p>
      </div>

      <div
        style={{
          margin: "8px 18px",
          padding: "14px 14px",
          background: urgent ? "var(--flag-bg)" : "var(--paper-2)",
          border: "1px solid " + (urgent ? "var(--flag)" : "var(--rule-soft)"),
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div className="smallcap" style={{ color: urgent ? "var(--flag)" : "var(--ink-3)" }}>{issue.nextLabel}</div>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "var(--serif)", fontSize: 26, fontWeight: 500, letterSpacing: "-0.015em" }}>
            {issue.nextDate}
          </span>
          {issue.commentClosesIn !== null && (
            <span
              className="mono"
              style={{ fontSize: 11, color: urgent ? "var(--flag)" : "var(--ink-2)" }}
            >
              {issue.commentClosesIn}d to comment
            </span>
          )}
        </div>
        {issue.commentClosesIn !== null && (
          <button type="button" className="solid" style={{ alignSelf: "flex-start" }}>
            How to comment ↗
          </button>
        )}
      </div>

      <div style={{ padding: "14px 18px 4px" }}>
        <div className="smallcap" style={{ marginBottom: 6 }}>Where it lives</div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: 10,
            background: "var(--paper-2)",
            border: "1px solid var(--rule-soft)",
            borderRadius: 3,
          }}
        >
          <FieldMark body={primary} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "var(--serif)", fontSize: 13.5, fontWeight: 500 }}>{primary.name}</div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>{primary.meets}</div>
          </div>
        </div>
        {others.length > 0 && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
            {others.map((o) => (
              <span key={o.id} className="pill" style={{ fontSize: 10 }}>
                <FieldMark body={o} size={12} /> <span style={{ marginLeft: 4 }}>{o.short}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {tone === "opinionated" && issue.signal && (
        <div style={{ padding: "12px 18px" }}>
          <SignalFlag kind={issue.signal} />
          <div className="margin-note" style={{ fontSize: 12, marginTop: 6 }}>{signalExplain(issue)}</div>
        </div>
      )}

      <div style={{ padding: "14px 18px 4px" }}>
        <div className="smallcap" style={{ marginBottom: 10 }}>Decision trail</div>
        <ol style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {issue.history.map((h, i) => {
            const b = findBody(h.body)!;
            return (
              <li key={i} style={{ display: "grid", gridTemplateColumns: "46px 1fr", gap: 10, paddingBottom: 8 }}>
                <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>{h.date}</span>
                <div>
                  <div
                    style={{
                      fontSize: 12,
                      color: h.upcoming ? "var(--ink)" : "var(--ink-2)",
                      fontWeight: h.upcoming ? 500 : 400,
                    }}
                  >
                    {h.event}
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: 9.5,
                      color: "var(--ink-3)",
                      marginTop: 2,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    {b.short}
                    {h.upcoming && " · upcoming"}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
