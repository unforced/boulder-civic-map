// Boulder Civic Map — data layer (real bodies, plausible-sounding recent issues).

export type TopicId =
  | "housing"
  | "transport"
  | "openspace"
  | "climate"
  | "safety"
  | "arts";

export type SignalKind =
  | "high-input"
  | "low-input"
  | "underrepresented"
  | "rushed"
  | "long-agenda"
  | "no-comment"
  | "field-session";

export interface Topic {
  id: TopicId;
  label: string;
  color: string;
  bg: string;
  glyph: string;
}

export interface Body {
  id: string;
  name: string;
  short: string;
  kind: "Elected" | "Appointed";
  seats: number;
  vacant: number;
  meets: string;
  cadence: string;
  room: string;
  topics: TopicId[];
}

export interface IssueHistoryEntry {
  date: string;
  body: string;
  event: string;
  upcoming?: boolean;
}

export interface Issue {
  id: string;
  title: string;
  topic: TopicId;
  crossTopics: TopicId[];
  bodies: string[];
  primary: string;
  stage: string;
  nextDate: string;
  nextLabel: string;
  commentClosesIn: number | null;
  publicInputCount: number;
  inputBaseline: number;
  signal: SignalKind | null;
  summary: string;
  history: IssueHistoryEntry[];
}

export interface CalendarEvent {
  day: number; // 0 = Monday
  date: string;
  dow: string;
  time: string | null;
  body: string | null;
  title: string;
  issues: string[];
  commentOpen: boolean;
  fmt: string | null;
  signal?: SignalKind;
  blank?: boolean;
}

export const TOPICS: Topic[] = [
  { id: "housing",   label: "Housing",        color: "var(--t-housing)",   bg: "var(--t-housing-bg)",   glyph: "HSG" },
  { id: "transport", label: "Transportation", color: "var(--t-transport)", bg: "var(--t-transport-bg)", glyph: "TRN" },
  { id: "openspace", label: "Open Space",     color: "var(--t-openspace)", bg: "var(--t-openspace-bg)", glyph: "OSP" },
  { id: "climate",   label: "Climate",        color: "var(--t-climate)",   bg: "var(--t-climate-bg)",   glyph: "CLM" },
  { id: "safety",    label: "Safety",         color: "var(--t-safety)",    bg: "var(--t-safety-bg)",    glyph: "SAF" },
  { id: "arts",      label: "Arts & Culture", color: "var(--t-arts)",      bg: "var(--t-arts-bg)",      glyph: "ART" },
];

export const BODIES: Body[] = [
  { id: "council",  name: "City Council",                short: "CC",   kind: "Elected",   seats: 9, vacant: 0, meets: "Tue · 6:00 PM",         cadence: "Weekly",        room: "Council Chambers",     topics: ["housing","transport","openspace","climate","safety","arts"] },
  { id: "planning", name: "Planning Board",              short: "PB",   kind: "Appointed", seats: 7, vacant: 0, meets: "1st & 3rd Thu · 6 PM",  cadence: "Twice-monthly", room: "Council Chambers",     topics: ["housing","transport"] },
  { id: "osbt",     name: "Open Space Bd. of Trustees",  short: "OSBT", kind: "Appointed", seats: 5, vacant: 1, meets: "2nd Wed · 6:00 PM",     cadence: "Monthly",       room: "OSMP HQ",              topics: ["openspace","climate"] },
  { id: "tab",      name: "Transportation Advisory Bd.", short: "TAB",  kind: "Appointed", seats: 7, vacant: 0, meets: "2nd Mon · 6:00 PM",     cadence: "Monthly",       room: "Penfield Tate II Bldg", topics: ["transport","climate"] },
  { id: "eab",      name: "Environmental Advisory Bd.",  short: "EAB",  kind: "Appointed", seats: 7, vacant: 2, meets: "1st Wed · 6:00 PM",     cadence: "Monthly",       room: "Penfield Tate II Bldg", topics: ["climate","openspace"] },
  { id: "hab",      name: "Housing Advisory Board",      short: "HAB",  kind: "Appointed", seats: 5, vacant: 0, meets: "2nd Mon · 6:00 PM",     cadence: "Monthly",       room: "Hybrid · Virtual",     topics: ["housing"] },
  { id: "lib",      name: "Library Commission",          short: "LIB",  kind: "Appointed", seats: 5, vacant: 0, meets: "1st Wed · 6:00 PM",     cadence: "Monthly",       room: "Main Library",         topics: ["arts"] },
  { id: "arts",     name: "Arts Commission",             short: "ART",  kind: "Appointed", seats: 7, vacant: 1, meets: "3rd Wed · 6:00 PM",     cadence: "Monthly",       room: "Dairy Arts Center",    topics: ["arts"] },
  { id: "prab",     name: "Parks & Rec Advisory Bd.",    short: "PRAB", kind: "Appointed", seats: 7, vacant: 0, meets: "4th Mon · 6:00 PM",     cadence: "Monthly",       room: "East Boulder Rec",     topics: ["openspace","arts"] },
  { id: "lmb",      name: "Landmarks Board",             short: "LMB",  kind: "Appointed", seats: 5, vacant: 0, meets: "1st Wed · 6:00 PM",     cadence: "Monthly",       room: "Penfield Tate II Bldg", topics: ["housing","arts"] },
  { id: "hrc",      name: "Human Relations Commission",  short: "HRC",  kind: "Appointed", seats: 9, vacant: 2, meets: "3rd Mon · 6:00 PM",     cadence: "Monthly",       room: "West Senior Center",   topics: ["safety","arts"] },
  { id: "wrab",     name: "Water Resources Advisory Bd.",short: "WRAB", kind: "Appointed", seats: 7, vacant: 0, meets: "3rd Mon · 4:00 PM",     cadence: "Monthly",       room: "WRF Conference Rm",    topics: ["climate","openspace"] },
];

export const ISSUES: Issue[] = [
  {
    id: "cu-south",
    title: "CU South annexation — flood mitigation phase II",
    topic: "openspace",
    crossTopics: ["climate", "housing"],
    bodies: ["council", "osbt", "wrab"],
    primary: "council",
    stage: "Open comment",
    nextDate: "May 26",
    nextLabel: "Council 2nd reading",
    commentClosesIn: 4,
    publicInputCount: 312,
    inputBaseline: 180,
    signal: "high-input",
    summary:
      "Second reading on the IGA with CU regarding flood mitigation at the South Campus property. Sets construction sequencing and acreage for natural-habitat block.",
    history: [
      { date: "Apr 9",  body: "osbt",    event: "OSBT vote: 3–1 in support with conditions" },
      { date: "Apr 22", body: "wrab",    event: "WRAB advisory memo issued (mitigation design)" },
      { date: "May 12", body: "council", event: "Council 1st reading · 8–1 to advance" },
      { date: "May 26", body: "council", event: "2nd reading & public hearing", upcoming: true },
    ],
  },
  {
    id: "occupancy",
    title: "Occupancy ordinance — Phase 2 revisit",
    topic: "housing",
    crossTopics: ["safety"],
    bodies: ["council", "hab", "planning"],
    primary: "council",
    stage: "Study session",
    nextDate: "May 21",
    nextLabel: "Council study session",
    commentClosesIn: null,
    publicInputCount: 96,
    inputBaseline: 140,
    signal: "low-input",
    summary:
      "Council reviews Phase 2 implementation data — enforcement complaints, per-capita rents, neighborhood impact. No vote scheduled; staff direction expected.",
    history: [
      { date: "Oct 2024", body: "council", event: "Phase 1 ordinance adopted · 6–3" },
      { date: "Mar 4",    body: "hab",     event: "HAB feedback memo on rollout" },
      { date: "May 21",   body: "council", event: "Study session — staff direction", upcoming: true },
    ],
  },
  {
    id: "folsom",
    title: "Folsom Street protected bike lanes — north segment",
    topic: "transport",
    crossTopics: ["climate", "safety"],
    bodies: ["tab", "council"],
    primary: "tab",
    stage: "Open comment",
    nextDate: "Jun 9",
    nextLabel: "TAB recommendation",
    commentClosesIn: 18,
    publicInputCount: 41,
    inputBaseline: 110,
    signal: "low-input",
    summary:
      "Staff proposal for Pine→Iris segment using flexible-post separation. TAB recommendation feeds into Council CIP budget vote later this summer.",
    history: [
      { date: "Jan 13", body: "tab", event: "Initial design concepts presented" },
      { date: "Apr 14", body: "tab", event: "Public open house · 80 attendees" },
      { date: "Jun 9",  body: "tab", event: "Recommendation vote", upcoming: true },
    ],
  },
  {
    id: "xcel",
    title: "Xcel Energy franchise renewal",
    topic: "climate",
    crossTopics: ["safety"],
    bodies: ["council", "eab"],
    primary: "council",
    stage: "Negotiation",
    nextDate: "Jun 2",
    nextLabel: "Council exec session + open update",
    commentClosesIn: null,
    publicInputCount: 218,
    inputBaseline: 160,
    signal: "rushed",
    summary:
      "Current franchise expires Aug 31. Council weighing renewal terms with undergrounding, beneficial-electrification, and opt-out provisions.",
    history: [
      { date: "Feb 4", body: "council", event: "Open priorities-setting session" },
      { date: "Apr 1", body: "eab",     event: "EAB conditions memo" },
      { date: "Jun 2", body: "council", event: "Public update + closed negotiation", upcoming: true },
      { date: "Jul 14", body: "council", event: "1st reading on renewal language", upcoming: true },
    ],
  },
  {
    id: "alpine-balsam",
    title: "Alpine–Balsam site plan — Phase 1 housing",
    topic: "housing",
    crossTopics: ["transport", "arts"],
    bodies: ["planning", "council", "lmb"],
    primary: "planning",
    stage: "Plan review",
    nextDate: "Jun 5",
    nextLabel: "Planning Board hearing",
    commentClosesIn: 14,
    publicInputCount: 156,
    inputBaseline: 140,
    signal: null,
    summary:
      "Site plan review for 220-unit mixed-affordability development on the former hospital parcel. Includes adaptive reuse of the Medical Pavilion.",
    history: [
      { date: "Aug 2024", body: "lmb",      event: "Landmarks compatibility review" },
      { date: "Mar 7",    body: "planning", event: "Concept review · feedback issued" },
      { date: "Jun 5",    body: "planning", event: "Site plan hearing", upcoming: true },
    ],
  },
  {
    id: "ebikes",
    title: "E-bikes on OSMP trails — extended pilot",
    topic: "openspace",
    crossTopics: ["transport"],
    bodies: ["osbt", "council"],
    primary: "osbt",
    stage: "Decision",
    nextDate: "May 28",
    nextLabel: "OSBT extension vote",
    commentClosesIn: 6,
    publicInputCount: 287,
    inputBaseline: 110,
    signal: "high-input",
    summary:
      "Two-year pilot allowing Class 1 e-bikes on selected multi-use trails expires Jun 30. OSBT to vote on extension, ban, or expansion based on usage data.",
    history: [
      { date: "2023",   body: "osbt", event: "Pilot adopted · 4–1" },
      { date: "Mar 11", body: "osbt", event: "Mid-pilot data presented" },
      { date: "May 28", body: "osbt", event: "Extension vote", upcoming: true },
    ],
  },
  {
    id: "encampment",
    title: "Encampment removal protocol — annual review",
    topic: "safety",
    crossTopics: ["housing"],
    bodies: ["council", "hrc"],
    primary: "council",
    stage: "Information item",
    nextDate: "Jun 16",
    nextLabel: "Council briefing",
    commentClosesIn: null,
    publicInputCount: 64,
    inputBaseline: 200,
    signal: "underrepresented",
    summary:
      "Annual review of the urban camping enforcement protocol. Includes data on outreach contacts, citations, and shelter placement rates.",
    history: [
      { date: "Jun 2024", body: "council", event: "Last annual review · no changes adopted" },
      { date: "Apr 21",   body: "hrc",     event: "HRC oversight memo · 5 recommendations" },
      { date: "Jun 16",   body: "council", event: "Council briefing + public comment", upcoming: true },
    ],
  },
  {
    id: "library-funding",
    title: "Library District funding rollout — year 2 budget",
    topic: "arts",
    crossTopics: [],
    bodies: ["lib"],
    primary: "lib",
    stage: "Budget review",
    nextDate: "Jun 4",
    nextLabel: "Library Commission review",
    commentClosesIn: 17,
    publicInputCount: 22,
    inputBaseline: 60,
    signal: null,
    summary:
      "Second-year operating budget under the new Library District tax. Includes Carnegie restoration timeline and bookmobile service expansion.",
    history: [
      { date: "Nov 2023", body: "lib", event: "District ballot measure passed · 67%" },
      { date: "Feb 5",    body: "lib", event: "Year 1 audit released" },
      { date: "Jun 4",    body: "lib", event: "Year 2 budget review", upcoming: true },
    ],
  },
];

// This week's events (Mon May 18 – Sun May 24, 2026)
export const EVENTS: CalendarEvent[] = [
  { day: 0, date: "May 18", dow: "Mon", time: "4:00 PM",  body: "wrab",     title: "Water Resources Advisory Bd.",        issues: ["cu-south"],         commentOpen: true,  fmt: "Hybrid" },
  { day: 0, date: "May 18", dow: "Mon", time: "6:00 PM",  body: "hrc",      title: "Human Relations Commission",          issues: ["encampment"],       commentOpen: true,  fmt: "In-person" },
  { day: 1, date: "May 19", dow: "Tue", time: "6:00 PM",  body: "council",  title: "City Council",                        issues: ["occupancy","xcel"], commentOpen: true,  fmt: "In-person", signal: "long-agenda" },
  { day: 2, date: "May 20", dow: "Wed", time: "6:00 PM",  body: "eab",      title: "Environmental Advisory Board",        issues: ["xcel"],             commentOpen: true,  fmt: "Virtual" },
  { day: 2, date: "May 20", dow: "Wed", time: "6:00 PM",  body: "arts",     title: "Arts Commission",                     issues: [],                   commentOpen: false, fmt: "In-person" },
  { day: 3, date: "May 21", dow: "Thu", time: "5:00 PM",  body: "council",  title: "Council study session",               issues: ["occupancy"],        commentOpen: false, fmt: "In-person", signal: "no-comment" },
  { day: 3, date: "May 21", dow: "Thu", time: "6:00 PM",  body: "planning", title: "Planning Board",                      issues: ["alpine-balsam"],    commentOpen: true,  fmt: "In-person" },
  { day: 5, date: "May 23", dow: "Sat", time: "10:00 AM", body: "osbt",     title: "OSBT field session — Marshall Mesa",  issues: ["ebikes"],           commentOpen: true,  fmt: "In-person", signal: "field-session" },
  { day: 6, date: "May 24", dow: "Sun", time: null,        body: null,       title: "—", issues: [], commentOpen: false, fmt: null, blank: true },
];

export const findTopic = (id: string | null | undefined): Topic | undefined =>
  TOPICS.find((t) => t.id === id);
export const findBody = (id: string | null | undefined): Body | undefined =>
  BODIES.find((b) => b.id === id);
export const findIssue = (id: string | null | undefined): Issue | undefined =>
  ISSUES.find((i) => i.id === id);
