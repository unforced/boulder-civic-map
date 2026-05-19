// Calendar view — week-at-a-glance.

import { findBody, findIssue, findTopic, EVENTS, TOPICS } from "../data";
import type { CalendarEvent, TopicId } from "../data";
import { FieldMark, PageHeader, SignalFlag, TopicSwatch } from "../components/Shell";
import type { Tone } from "../components/Shell";

interface Props {
  tone: Tone;
  mode: "desktop" | "mobile";
  onPickIssue: (id: string) => void;
  selectedTopic: TopicId | null;
  setSelectedTopic: (id: TopicId | null) => void;
}

export function ViewCalendar(props: Props) {
  return props.mode === "mobile" ? <CalendarMobile {...props} /> : <CalendarDesktop {...props} />;
}

const DAY_META = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DATES = ["May 18", "May 19", "May 20", "May 21", "May 22", "May 23", "May 24"];

function eventsMatchTopic(e: CalendarEvent, topic: TopicId | null): boolean {
  if (!topic) return true;
  return e.issues.some((iid) => {
    const i = findIssue(iid);
    return !!i && (i.topic === topic || i.crossTopics.includes(topic));
  });
}

function CalendarDesktop({ tone, onPickIssue, selectedTopic, setSelectedTopic }: Props) {
  const days = Array.from({ length: 7 }, (_, i) => i);

  const filteredEvents = EVENTS.filter((e) => eventsMatchTopic(e, selectedTopic));

  return (
    <div style={{ padding: "28px 28px 40px" }}>
      <PageHeader
        folio="Folio II"
        kana="This week"
        title={
          <>
            What's happening this week
            <br />
            <em style={{ color: "var(--ink-2)" }}>worth knowing about.</em>
          </>
        }
        subtitle="A week in Boulder civics. Filter by topic, or read straight through. Bold dates have at least one item with public comment open."
        right={
          <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", textAlign: "right" }}>
            <div className="smallcap">Week 21</div>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: 28,
                color: "var(--ink)",
                lineHeight: 1,
                fontWeight: 500,
                marginTop: 4,
              }}
            >
              May 18 – 24
            </div>
            <div style={{ marginTop: 4 }}>
              {filteredEvents.filter((e) => !e.blank).length} convenings · {filteredEvents.filter((e) => e.commentOpen).length} with open comment
            </div>
          </div>
        }
      />

      <div
        style={{
          marginTop: 24,
          marginBottom: 18,
          display: "flex",
          alignItems: "center",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <span className="smallcap">Filter</span>
        <button
          type="button"
          className="chip"
          data-active={!selectedTopic ? "true" : "false"}
          onClick={() => setSelectedTopic(null)}
        >
          All topics
        </button>
        {TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            className="chip"
            data-active={selectedTopic === t.id ? "true" : "false"}
            onClick={() => setSelectedTopic(t.id)}
          >
            <TopicSwatch topic={t} /> <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Week strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          borderTop: "1px solid var(--rule)",
          borderLeft: "1px solid var(--rule-soft)",
        }}
      >
        {days.map((d) => {
          const events = filteredEvents.filter((e) => e.day === d);
          const hasComment = events.some((e) => e.commentOpen);
          const isWeekend = d >= 5;
          return (
            <div
              key={d}
              style={{
                borderRight: "1px solid var(--rule-soft)",
                minHeight: 360,
                padding: "12px 12px 16px",
                background: isWeekend ? "var(--paper-2)" : "var(--paper)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  borderBottom: "1px solid var(--rule-soft)",
                  paddingBottom: 8,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span
                    className="mono"
                    style={{
                      fontSize: 9.5,
                      color: "var(--ink-3)",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                    }}
                  >
                    {DAY_META[d]}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: 22,
                      fontWeight: hasComment ? 600 : 500,
                      letterSpacing: "-0.01em",
                      color: hasComment ? "var(--ink)" : "var(--ink-2)",
                    }}
                  >
                    {DATES[d].split(" ")[1]}
                  </span>
                </div>
                {hasComment && (
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "var(--ink)",
                      marginTop: 6,
                    }}
                    title="Comment open"
                  />
                )}
              </div>

              {events.filter((e) => !e.blank).length === 0 ? (
                <div
                  className="margin-note"
                  style={{
                    fontSize: 11.5,
                    color: "var(--ink-3)",
                    textAlign: "center",
                    marginTop: 24,
                  }}
                >
                  {isWeekend ? "—" : "no items"}
                </div>
              ) : (
                events
                  .filter((e) => !e.blank)
                  .map((e, i) => <CalEvent key={i} ev={e} tone={tone} onPickIssue={onPickIssue} />)
              )}
            </div>
          );
        })}
      </div>

      {/* legend */}
      <div style={{ marginTop: 16, display: "flex", gap: 22, flexWrap: "wrap" }}>
        <LegendItem dot="solid" label="Comment open" />
        <LegendItem dot="hollow" label="Information / closed" />
        <LegendItem dot="flag" label="Opinionated signal" />
        <div style={{ flex: 1 }} />
        <span className="margin-note" style={{ fontSize: 12.5, color: "var(--ink-3)" }}>
          One week shown. Future weeks become available as agendas drop (typically 6 days ahead).
        </span>
      </div>
    </div>
  );
}

function LegendItem({ dot, label }: { dot: "solid" | "hollow" | "flag"; label: string }) {
  const style = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontFamily: "var(--mono)",
    fontSize: 10,
    color: "var(--ink-3)",
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
  };
  if (dot === "solid") {
    return (
      <span style={style}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--ink)" }} />
        {label}
      </span>
    );
  }
  if (dot === "hollow") {
    return (
      <span style={style}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", border: "1px solid var(--ink-2)" }} />
        {label}
      </span>
    );
  }
  return (
    <span style={style}>
      <span style={{ width: 8, height: 2, background: "var(--flag)" }} />
      {label}
    </span>
  );
}

function CalEvent({
  ev,
  tone,
  onPickIssue,
}: {
  ev: CalendarEvent;
  tone: Tone;
  onPickIssue: (id: string) => void;
}) {
  const body = ev.body ? findBody(ev.body) : null;
  return (
    <div
      style={{
        borderTop: "1px solid var(--rule-soft)",
        paddingTop: 8,
        display: "flex",
        flexDirection: "column",
        gap: 5,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span
          className="mono"
          style={{
            fontSize: 11,
            fontWeight: 500,
            color: ev.commentOpen ? "var(--ink)" : "var(--ink-2)",
          }}
        >
          {ev.time}
        </span>
        {!ev.commentOpen && (
          <span className="mono" style={{ fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.08em" }}>
            closed
          </span>
        )}
        {ev.fmt && (
          <span
            style={{
              marginLeft: "auto",
              fontFamily: "var(--mono)",
              fontSize: 9,
              color: "var(--ink-3)",
              letterSpacing: "0.06em",
            }}
          >
            {ev.fmt}
          </span>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
        {body && <FieldMark body={body} size={18} />}
        <div
          style={{
            fontFamily: "var(--serif)",
            fontSize: 13.5,
            fontWeight: 500,
            lineHeight: 1.2,
            letterSpacing: "-0.005em",
            flex: 1,
          }}
        >
          {ev.title}
        </div>
      </div>
      {ev.issues.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 3, marginTop: 2 }}>
          {ev.issues.map((iid) => {
            const issue = findIssue(iid);
            if (!issue) return null;
            const t = findTopic(issue.topic)!;
            return (
              <button
                key={iid}
                type="button"
                onClick={() => onPickIssue(iid)}
                style={{
                  textAlign: "left",
                  background: "transparent",
                  border: 0,
                  padding: 0,
                  cursor: "pointer",
                  display: "flex",
                  gap: 5,
                  alignItems: "flex-start",
                  fontFamily: "var(--sans)",
                }}
              >
                <span
                  style={{
                    width: 3,
                    alignSelf: "stretch",
                    background: t.color,
                    marginTop: 3,
                    marginBottom: 3,
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: 11.5, color: "var(--ink-2)", lineHeight: 1.25 }}>{issue.title}</span>
              </button>
            );
          })}
        </div>
      )}
      {tone === "opinionated" && ev.signal && (
        <div style={{ marginTop: 4 }}>
          <SignalFlag kind={ev.signal} />
        </div>
      )}
    </div>
  );
}

// ─── Mobile ─────────────────────────────────────────────────────────
function CalendarMobile({ tone, onPickIssue, selectedTopic, setSelectedTopic }: Props) {
  const filteredEvents = EVENTS.filter((e) => eventsMatchTopic(e, selectedTopic));

  return (
    <div style={{ padding: "16px 18px 22px" }}>
      <div className="smallcap" style={{ marginBottom: 6 }}>Folio II · This week</div>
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
        Week 21 · May 18 – 24.
      </h1>
      <p className="margin-note" style={{ marginTop: 6, fontSize: 13 }}>
        {filteredEvents.filter((e) => !e.blank).length} convenings,{" "}
        {filteredEvents.filter((e) => e.commentOpen).length} with open comment.
      </p>

      <div style={{ marginTop: 14, display: "flex", gap: 6, flexWrap: "wrap" }}>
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

      <div style={{ marginTop: 18 }}>
        {Array.from({ length: 7 }, (_, d) => {
          const events = filteredEvents.filter((e) => e.day === d && !e.blank);
          const hasComment = events.some((e) => e.commentOpen);
          const isWeekend = d >= 5;
          return (
            <div
              key={d}
              style={{
                borderTop: "1px solid var(--rule-soft)",
                padding: "14px 0",
                display: "grid",
                gridTemplateColumns: "64px 1fr",
                gap: 14,
              }}
            >
              <div>
                <span
                  className="mono"
                  style={{
                    fontSize: 9.5,
                    color: "var(--ink-3)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  {DAY_META[d]}
                </span>
                <div
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: 22,
                    fontWeight: hasComment ? 600 : 500,
                    letterSpacing: "-0.01em",
                    color: hasComment ? "var(--ink)" : "var(--ink-2)",
                    lineHeight: 1.1,
                    marginTop: 2,
                  }}
                >
                  {DATES[d].split(" ")[1]}
                </div>
                {hasComment && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "var(--ink)",
                      marginTop: 6,
                    }}
                  />
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {events.length === 0 ? (
                  <div className="margin-note" style={{ fontSize: 12, color: "var(--ink-3)" }}>
                    {isWeekend ? "—" : "no items"}
                  </div>
                ) : (
                  events.map((e, i) => <CalEvent key={i} ev={e} tone={tone} onPickIssue={onPickIssue} />)
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
