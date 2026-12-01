import { Diagram, type DiagramEdge, type DiagramNode, type DiagramTheme } from "./Diagram";

export type DiagramName = "reminders" | "nudge" | "sitemap";

/* Column and row positions shared by the two flow charts: four columns, and rows 120 apart. */
const C = [0, 210, 420, 630];
const R = [0, 120, 240, 360, 480, 600];

/** User flow 1: setting up habit stacking with reminders. Teal. */
const REMINDERS_THEME: DiagramTheme = { line: "#033f63", step: "#d7e3ea", accent: "#033f63", end: "#e3eae0", chip: "#fdfdfb" };

const reminderNodes: DiagramNode[] = [
  { id: "s", x: C[0], y: R[0], kind: "end", lines: ["Open the", "exercise tab"] },
  // Three lines need a taller box, raised to stay level with its row
  { id: "a", x: C[1], y: R[0] - 8, h: 80, lines: ["Show weekly", "exercises and", "progress"] },
  { id: "d1", x: C[2], y: R[0], kind: "decision", lines: ["Reminder already", "set up?"] },
  { id: "b", x: C[3], y: R[0], lines: ["Show reminder", "details"] },
  { id: "n", x: C[1], y: R[1], lines: ["Show “Add a", "reminder” banner"] },
  { id: "e1", x: C[2], y: R[1], kind: "tag", lines: ["Back to the", "exercise list"] },
  { id: "d2", x: C[3], y: R[1], kind: "decision", lines: ["Stack another", "habit?"] },
  { id: "d3", x: C[1], y: R[2], kind: "decision", lines: ["Want a", "notification?"] },
  { id: "c", x: C[3], y: R[2], lines: ["Select exercises"] },
  { id: "p", x: C[3], y: R[3], lines: ["Pick a start date"] },
  { id: "d4", x: C[2], y: R[3], kind: "decision", lines: ["Location-based?"] },
  { id: "l1", x: C[1], y: R[3], lines: ["Enable location", "sharing"] },
  { id: "l2", x: C[1], y: R[4], lines: ["Pick a location"] },
  { id: "t", x: C[2], y: R[4], lines: ["Pick a time"] },
  { id: "x", x: C[1], y: R[5], lines: ["Add optional early", "reminder or repeat"] },
  { id: "z", x: C[0], y: R[5], kind: "end", lines: ["Save and add"] },
];

const reminderEdges: DiagramEdge[] = [
  { from: "s.r", to: "a.l" },
  { from: "a.r", to: "d1.l" },
  { from: "d1.r", to: "b.l", label: "Yes", at: [C[2] + 170 + 20, R[0] + 6] },
  { from: "b.b", to: "d2.t" },
  { from: "d1.b", to: "n.t", via: [[C[2] + 85, 92], [C[1] + 85, 92]], label: "No", at: [C[2] + 85, 78] },
  { from: "d2.l", to: "e1.r", label: "No", at: [C[2] + 170 + 20, R[1] + 6] },
  { from: "d2.b", to: "c.t", label: "Yes" },
  { from: "n.b", to: "d3.t" },
  { from: "d3.r", to: "c.l", label: "Yes", at: [C[2] + 85, R[2] + 32] },
  { from: "c.b", to: "p.t" },
  { from: "p.l", to: "d4.r" },
  { from: "d4.l", to: "l1.r", label: "Yes", at: [C[1] + 170 + 20, R[3] + 6] },
  { from: "d4.b", to: "t.t", label: "No" },
  { from: "l1.b", to: "l2.t" },
  { from: "l2.b", to: "x.t" },
  { from: "t.b", to: "x.r", via: [[C[2] + 85, R[5] + 32]] },
  { from: "x.l", to: "z.r" },
];

/* Phone versions of the flow charts: the same steps in 2 columns, so the text stays readable without scrolling sideways.
   Keep their wording in step with the wide charts: each takes its text from them and only moves the boxes. */
const NW = 156;
/** Left and right columns, and the line that runs up the right-hand side. */
const L = 0;
const RT = NW + 42;
const SIDE = RT + NW + 22;
const NARROW_W = SIDE + 8;

/** The wide chart's nodes, moved to new places: [column, row center] for each. */
function moved(nodes: DiagramNode[], places: Record<string, [number, number]>): DiagramNode[] {
  return nodes.map((n) => {
    const [x, mid] = places[n.id];
    return { ...n, x, y: mid - (n.h ?? 64) / 2, w: NW };
  });
}

/** Row middles for the first flow. */
const r = (row: number) => 40 + row * 108;
const reminderNarrowNodes = moved(reminderNodes, {
  s: [L, r(0)],
  a: [L, r(1)],
  e1: [RT, r(1)],
  d1: [L, r(2)],
  b: [RT, r(2)],
  n: [L, r(3)],
  d2: [RT, r(3)],
  d3: [L, r(4)],
  c: [RT, r(4)],
  p: [RT, r(5)],
  d4: [RT, r(6)],
  l1: [L, r(6)],
  t: [RT, r(7)],
  l2: [L, r(7)],
  x: [L, r(8)],
  z: [L, r(9)],
});
/** Labels on sideways arrows sit just above the line, in the gap between the columns. */
const GAP = NW + 21;
const reminderNarrowEdges: DiagramEdge[] = [
  { from: "s.b", to: "a.t" },
  { from: "a.b", to: "d1.t" },
  { from: "d1.r", to: "b.l", label: "Yes", at: [GAP, r(2) - 14] },
  { from: "b.b", to: "d2.t" },
  { from: "d1.b", to: "n.t", label: "No" },
  { from: "d2.r", to: "e1.r", via: [[SIDE, r(3)], [SIDE, r(1)]], label: "No", at: [SIDE - 4, r(2)] },
  { from: "d2.b", to: "c.t", label: "Yes" },
  { from: "n.b", to: "d3.t" },
  { from: "d3.r", to: "c.l", label: "Yes", at: [GAP, r(4) - 14] },
  { from: "c.b", to: "p.t" },
  { from: "p.b", to: "d4.t" },
  { from: "d4.l", to: "l1.r", label: "Yes", at: [GAP, r(6) - 14] },
  { from: "d4.b", to: "t.t", label: "No" },
  { from: "l1.b", to: "l2.t" },
  { from: "l2.b", to: "x.t" },
  { from: "t.b", to: "x.r", via: [[RT + NW / 2, r(8)]] },
  { from: "x.b", to: "z.t" },
];

/** User flow 2: planning exercises through a buddy's nudge. Coral. */
const NUDGE_THEME: DiagramTheme = { line: "#c25244", step: "#fcdbd5", accent: "#c25244", end: "#e3eae0", chip: "#fdfdfb" };
const NR = [0, 130, 260, 390];
const nz = (row: number, h: number) => NR[row] + (80 - h) / 2;

const nudgeNodes: DiagramNode[] = [
  { id: "s", x: C[0], y: nz(0, 64), kind: "end", lines: ["Buddy sends a", "nudge in the app"] },
  { id: "d1", x: C[1], y: nz(0, 64), kind: "decision", lines: ["Want to do today’s", "exercise?"] },
  { id: "n1", x: C[2], y: nz(0, 80), h: 80, lines: ["Long-press to mark", "complete or snooze", "(15, 30 or 60 min)"] },
  { id: "d2", x: C[2], y: nz(1, 64), kind: "decision", lines: ["Snoozed?"] },
  { id: "yn", x: C[3], y: nz(1, 64), kind: "end", lines: ["Notified at the", "chosen time"] },
  { id: "m", x: C[2], y: nz(2, 64), kind: "end", lines: ["Exercise marked", "complete"] },
  { id: "q1", x: C[1], y: nz(1, 80), h: 80, lines: ["Autoplay a new", "session, open the", "first exercise"] },
  { id: "q2", x: C[1], y: nz(2, 80), h: 80, lines: ["Complete the", "exercise and", "session"] },
  { id: "q3", x: C[1], y: nz(3, 64), lines: ["Show session", "summary"] },
  { id: "q4", x: C[2], y: nz(3, 64), lines: ["Open the", "community page"] },
  { id: "q5", x: C[3], y: nz(3, 100), h: 100, kind: "end", lines: ["Progress bar", "grows on the", "daily buddy", "challenge widget"] },
];

const nudgeEdges: DiagramEdge[] = [
  { from: "s.r", to: "d1.l" },
  { from: "d1.r", to: "n1.l", label: "No", at: [C[1] + 170 + 20, nz(0, 64) - 2] },
  { from: "d1.b", to: "q1.t", label: "Yes" },
  { from: "n1.b", to: "d2.t" },
  { from: "d2.r", to: "yn.l", label: "Yes", at: [C[2] + 170 + 20, nz(1, 64) - 2] },
  { from: "d2.b", to: "m.t", label: "No" },
  { from: "q1.b", to: "q2.t" },
  { from: "q2.b", to: "q3.t" },
  { from: "q3.r", to: "q4.l" },
  { from: "q4.r", to: "q5.l" },
];

/** Row middles for the second flow. */
const q = (row: number) => 50 + row * 116;
const nudgeNarrowNodes = moved(nudgeNodes, {
  s: [L, q(0)],
  d1: [L, q(1)],
  n1: [RT, q(1)],
  d2: [RT, q(2)],
  yn: [RT, q(3)],
  m: [RT, q(4)],
  q1: [L, q(2)],
  q2: [L, q(3)],
  q3: [L, q(4)],
  q4: [L, q(5)],
  q5: [L, q(6)],
});
const nudgeNarrowEdges: DiagramEdge[] = [
  { from: "s.b", to: "d1.t" },
  { from: "d1.r", to: "n1.l", label: "No", at: [GAP, q(1) - 14] },
  { from: "d1.b", to: "q1.t", label: "Yes" },
  { from: "n1.b", to: "d2.t" },
  { from: "d2.b", to: "yn.t", label: "Yes" },
  { from: "d2.r", to: "m.r", via: [[SIDE, q(2)], [SIDE, q(4)]], label: "No", at: [SIDE - 4, q(3)] },
  { from: "q1.b", to: "q2.t" },
  { from: "q2.b", to: "q3.t" },
  { from: "q3.b", to: "q4.t" },
  { from: "q4.b", to: "q5.t" },
];

/** Information architecture. One color per branch: navy Home, sage Exercises, coral Community, grey Profile. */
const SITE_THEME: DiagramTheme = { line: "#033f63", step: "#d7e3ea", accent: "#033f63", end: "#e3eae0", chip: "#fdfdfb" };
const EX = { stroke: "#5f7a58", fill: "#e3eae0" };
const CM = { stroke: "#c25244", fill: "#fcdbd5" };
const PR = { stroke: "#7f8a8a", fill: "#e6e9e9" };
/* Columns, the width of a box, and of an indented one under it. The indent leaves each side arrow room to show, and
   the indented box is wide enough for its longest name. */
const X = [0, 224, 448, 672, 896];
const PW = 170;
const IN = 28;
const CW = 182;
const SITE_W = X[4] + IN + CW;
/** The middle of a column's boxes, where lines drop from. */
const cx = (col: number) => X[col] + PW / 2;
/** Where the line down the side of a column runs: just inside it for indented boxes, or in the gap before it. */
const inner = (col: number) => X[col] + 10;
const outer = (col: number) => X[col] - 20;
const SR = [224, 288, 352, 416, 480, 544, 608, 672];

const siteNodes: DiagramNode[] = [
  { id: "ob", x: X[0], y: 0, w: PW, kind: "page", stroke: "#6f6f6f", lines: ["Onboarding"] },
  { id: "hm", x: X[2], y: 0, w: PW, kind: "tab", lines: ["Home"] },
  { id: "wg", x: X[3], y: 0, kind: "note", align: "left", stroke: "#033f63", lines: ["On home", "Alert: new cards imported", "Button: start today’s session", "Widgets: nudge buddy, streak, goal progress"], h: 100 },
  // Exercises
  { id: "ex", x: X[1], y: 150, w: PW, kind: "tab", fill: EX.fill, stroke: EX.stroke, lines: ["Exercises"] },
  { id: "nc", x: X[0], y: SR[0], w: PW, kind: "component", stroke: EX.stroke, lines: ["New cards (modal)"] },
  { id: "ns", x: X[0], y: SR[1], w: PW, kind: "page", stroke: EX.stroke, lines: ["New session"] },
  { id: "ee", x: X[0], y: SR[2], w: PW, kind: "page", stroke: EX.stroke, lines: ["Exercise"] },
  { id: "ec", x: X[0], y: SR[3], w: PW, kind: "page", stroke: EX.stroke, lines: ["Exercise complete"] },
  { id: "ss", x: X[0], y: SR[4], w: PW, kind: "page", stroke: EX.stroke, lines: ["Session summary"] },
  { id: "nw", x: X[1], y: SR[0], w: PW, kind: "page", stroke: EX.stroke, lines: ["Newest week"] },
  { id: "pw", x: X[1], y: SR[1], w: PW, kind: "page", stroke: EX.stroke, lines: ["Past week"] },
  { id: "ls", x: X[1], y: SR[2], w: PW, kind: "page", stroke: EX.stroke, lines: ["List of sessions"] },
  { id: "rm", x: X[2], y: SR[0], w: PW, kind: "page", stroke: EX.stroke, lines: ["Reminders"] },
  { id: "ar", x: X[2], y: SR[1], w: PW, kind: "component", stroke: EX.stroke, lines: ["Add reminder"] },
  { id: "se", x: X[2], y: SR[2], w: PW, kind: "page", stroke: EX.stroke, lines: ["Select exercises"] },
  { id: "sd", x: X[2], y: SR[3], w: PW, kind: "page", stroke: EX.stroke, lines: ["Select details"] },
  // Community
  { id: "cm", x: X[3], y: 150, w: PW, kind: "tab", fill: CM.fill, stroke: CM.stroke, lines: ["Community"] },
  { id: "jg", x: X[3], y: SR[0], w: PW, kind: "page", stroke: CM.stroke, lines: ["Join group"] },
  { id: "ch", x: X[3], y: SR[1], w: PW, kind: "page", stroke: CM.stroke, lines: ["Challenges"] },
  { id: "db", x: X[3] + IN, y: SR[2], w: CW, kind: "page", stroke: CM.stroke, lines: ["Daily buddy challenge"] },
  { id: "bl", x: X[3] + IN, y: SR[3], w: CW, kind: "page", stroke: CM.stroke, lines: ["Buddy leaderboard"] },
  { id: "fd", x: X[3], y: SR[4], w: PW, kind: "page", stroke: CM.stroke, lines: ["Feed"] },
  { id: "ug", x: X[3] + IN, y: SR[5], w: CW, kind: "page", stroke: CM.stroke, lines: ["User goal"] },
  { id: "fg", x: X[3] + IN, y: SR[6], w: CW, kind: "page", stroke: CM.stroke, lines: ["Friend’s goals"] },
  { id: "gf", x: X[3] + IN, y: SR[7], w: CW, kind: "page", stroke: CM.stroke, lines: ["Group feed"] },
  // Profile
  { id: "pr", x: X[4], y: 150, w: PW, kind: "tab", fill: PR.fill, stroke: PR.stroke, lines: ["User profile"] },
  { id: "ps", x: X[4], y: SR[0], w: PW, kind: "page", stroke: PR.stroke, lines: ["Profile settings"] },
  { id: "nd", x: X[4] + IN, y: SR[1], w: CW, kind: "page", stroke: PR.stroke, lines: ["Name, demographics"] },
  { id: "go", x: X[4] + IN, y: SR[2], w: CW, kind: "page", stroke: PR.stroke, lines: ["Goals"] },
  { id: "gr", x: X[4] + IN, y: SR[3], w: CW, kind: "page", stroke: PR.stroke, lines: ["General reminders"] },
];

/** The y of the middle of a site-map row. */
const mid = (row: number) => SR[row] + 22;

const siteEdges: DiagramEdge[] = [
  { from: "ob.r", to: "hm.l" },
  { from: "hm.r", to: "wg.l", dashed: true },
  { from: "hm.b", to: "ex.t", via: [[cx(2), 125], [cx(1), 125]], color: EX.stroke },
  { from: "hm.b", to: "cm.t", via: [[cx(2), 125], [cx(3), 125]], color: CM.stroke },
  { from: "hm.b", to: "pr.t", via: [[cx(2), 125], [cx(4), 125]], color: PR.stroke },
  // Exercises
  { from: "ex.b", to: "nc.t", via: [[cx(1), 209], [cx(0), 209]], color: EX.stroke },
  { from: "ex.b", to: "nw.t", color: EX.stroke },
  { from: "ex.b", to: "rm.t", via: [[cx(1), 209], [cx(2), 209]], color: EX.stroke },
  { from: "ex.b", to: "pw.l", via: [[cx(1), 209], [outer(1), 209], [outer(1), mid(1)]], color: EX.stroke },
  { from: "nc.b", to: "ns.t", color: EX.stroke },
  { from: "ns.b", to: "ee.t", color: EX.stroke },
  { from: "ee.b", to: "ec.t", color: EX.stroke },
  { from: "ec.b", to: "ss.t", color: EX.stroke },
  { from: "pw.b", to: "ls.t", color: EX.stroke },
  { from: "rm.b", to: "ar.t", dashed: true, color: EX.stroke },
  { from: "ar.b", to: "se.t", dashed: true, color: EX.stroke },
  { from: "se.b", to: "sd.t", color: EX.stroke },
  // Community
  { from: "cm.b", to: "jg.t", color: CM.stroke },
  { from: "cm.b", to: "ch.l", via: [[cx(3), 209], [outer(3), 209], [outer(3), mid(1)]], color: CM.stroke },
  { from: "cm.b", to: "fd.l", via: [[cx(3), 209], [outer(3), 209], [outer(3), mid(4)]], color: CM.stroke },
  { from: "ch.b", to: "db.t", drop: true, color: CM.stroke },
  { from: "ch.b", to: "bl.l", via: [[cx(3), 342], [inner(3), 342], [inner(3), mid(3)]], color: CM.stroke },
  { from: "fd.b", to: "ug.t", drop: true, color: CM.stroke },
  { from: "fd.b", to: "fg.l", via: [[cx(3), 534], [inner(3), 534], [inner(3), mid(6)]], color: CM.stroke },
  { from: "fd.b", to: "gf.l", via: [[cx(3), 534], [inner(3), 534], [inner(3), mid(7)]], color: CM.stroke },
  // Profile
  { from: "pr.b", to: "ps.t", color: PR.stroke },
  { from: "ps.b", to: "nd.t", drop: true, color: PR.stroke },
  { from: "ps.b", to: "go.l", via: [[cx(4), 278], [inner(4), 278], [inner(4), mid(2)]], color: PR.stroke },
  { from: "ps.b", to: "gr.l", via: [[cx(4), 278], [inner(4), 278], [inner(4), mid(3)]], color: PR.stroke },
];

function Key() {
  const y = 722;
  const font = { fontFamily: "var(--font-body), system-ui, sans-serif" };
  const items: { x: number; node: React.ReactNode; text: string }[] = [
    { x: 0, node: <rect x={0} y={y} width={30} height={18} rx={5} fill="#d7e3ea" stroke="#033f63" strokeWidth={1.75} />, text: "Main tab" },
    { x: 130, node: <rect x={130} y={y} width={30} height={18} rx={5} fill="#fdfdfb" stroke="#033f63" strokeWidth={1.75} />, text: "Page" },
    { x: 230, node: <rect x={230} y={y} width={30} height={18} rx={5} fill="none" stroke="#033f63" strokeWidth={1.75} strokeDasharray="5 4" />, text: "Component on a page" },
  ];
  return (
    <g>
      <text x={0} y={y - 14} fontSize={14} fontWeight={700} fill="#10232f" style={font}>
        Key
      </text>
      {items.map((it) => (
        <g key={it.text}>
          {it.node}
          <text x={it.x + 38} y={y + 9} dy="0.35em" fontSize={14} fill="#10232f" style={font}>
            {it.text}
          </text>
        </g>
      ))}
    </g>
  );
}

/* The site map on narrow screens: an indented outline in real text. Keep it in step with siteNodes above. */
type Page = {
  name: string;
  /** A component on a page (dashed), as in the wide map's key. */
  part?: boolean;
  /** Pages that follow this one in order, shown under it with a down arrow. */
  next?: Page[];
  /** Pages inside this one, indented. */
  under?: Page[];
};

const SITE_OUTLINE: { name: string; fill: string; stroke: string; pages: Page[] }[] = [
  {
    name: "Exercises",
    ...EX,
    pages: [
      { name: "New cards (modal)", part: true, next: [{ name: "New session" }, { name: "Exercise" }, { name: "Exercise complete" }, { name: "Session summary" }] },
      { name: "Newest week" },
      { name: "Past week", under: [{ name: "List of sessions" }] },
      { name: "Reminders", next: [{ name: "Add reminder", part: true }, { name: "Select exercises" }, { name: "Select details" }] },
    ],
  },
  {
    name: "Community",
    ...CM,
    pages: [
      { name: "Join group" },
      { name: "Challenges", under: [{ name: "Daily buddy challenge" }, { name: "Buddy leaderboard" }] },
      { name: "Feed", under: [{ name: "User goal" }, { name: "Friend’s goals" }, { name: "Group feed" }] },
    ],
  },
  {
    name: "User profile",
    ...PR,
    pages: [{ name: "Profile settings", under: [{ name: "Name, demographics" }, { name: "Goals" }, { name: "General reminders" }] }],
  },
];

function PageBox({ page, stroke }: { page: Page; stroke: string }) {
  return (
    <span className={`block rounded-[10px] border-[1.75px] px-3 py-2 text-[15px] leading-snug ${page.part ? "border-dashed" : "bg-white"}`} style={{ borderColor: stroke }}>
      {page.name}
      {page.part && <span className="sr-only"> (component on a page)</span>}
    </span>
  );
}

function SiteOutline({ label }: { label: string }) {
  const tab = "rounded-[10px] border-[1.75px] px-3 py-2 text-center text-[16px] font-bold";
  return (
    <div role="group" aria-label={label} className="text-deep">
      <p className="rounded-[10px] border-[1.75px] border-[#6f6f6f] bg-white px-3 py-2 text-center text-[15px]">Onboarding</p>
      <p aria-hidden="true" className="text-center leading-6 text-teal-deep">↓</p>
      <p className={`${tab} border-teal-deep bg-[#d7e3ea]`}>Home</p>
      <div className="mt-2 rounded-[12px] border-[1.75px] border-dashed border-teal-deep px-3 py-2 text-[14px] leading-snug">
        <p className="font-bold">On home</p>
        <p>Alert: new cards imported</p>
        <p>Button: start today’s session</p>
        <p>Widgets: nudge buddy, streak, goal progress</p>
      </div>
      {SITE_OUTLINE.map((branch) => (
        <div key={branch.name} className="mt-5">
          <p className={tab} style={{ background: branch.fill, borderColor: branch.stroke }}>
            {branch.name}
          </p>
          <ul className="ml-2 mt-2 grid gap-2 border-l-2 pl-3" style={{ borderColor: branch.stroke }}>
            {branch.pages.map((page) => (
              <li key={page.name}>
                <PageBox page={page} stroke={branch.stroke} />
                {page.next && (
                  <ol>
                    {page.next.map((step) => (
                      <li key={step.name}>
                        <span aria-hidden="true" className="block text-center leading-6" style={{ color: branch.stroke }}>
                          ↓
                        </span>
                        <PageBox page={step} stroke={branch.stroke} />
                      </li>
                    ))}
                  </ol>
                )}
                {page.under && (
                  <ul className="ml-2 mt-2 grid gap-2 border-l-2 pl-3" style={{ borderColor: branch.stroke }}>
                    {page.under.map((child) => (
                      <li key={child.name}>
                        <PageBox page={child} stroke={branch.stroke} />
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="mt-5 text-[14px]">A dashed box is a component on a page.</p>
    </div>
  );
}

/** What a diagram shows where the screen is too narrow for the wide drawing (see Pic for where each one switches). */
export function NarrowDiagram({ name, label }: { name: DiagramName; label: string }) {
  if (name === "reminders") {
    return <Diagram id="d-reminders-narrow" width={NARROW_W} height={r(9) + 40} theme={REMINDERS_THEME} nodes={reminderNarrowNodes} edges={reminderNarrowEdges} label={label} />;
  }
  if (name === "nudge") {
    return <Diagram id="d-nudge-narrow" width={NARROW_W} height={q(6) + 60} theme={NUDGE_THEME} nodes={nudgeNarrowNodes} edges={nudgeNarrowEdges} label={label} />;
  }
  return <SiteOutline label={label} />;
}

export function DiagramByName({ name, label }: { name: DiagramName; label: string }) {
  if (name === "reminders") {
    return <Diagram id="d-reminders" width={800} height={664} theme={REMINDERS_THEME} nodes={reminderNodes} edges={reminderEdges} label={label} />;
  }
  if (name === "nudge") {
    return <Diagram id="d-nudge" width={800} height={480} theme={NUDGE_THEME} nodes={nudgeNodes} edges={nudgeEdges} label={label} />;
  }
  return (
    <Diagram id="d-site" width={SITE_W} height={752} theme={SITE_THEME} nodes={siteNodes} edges={siteEdges} label={label}>
      <Key />
    </Diagram>
  );
}
