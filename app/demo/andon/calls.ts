/* Sample data and rules for the Digital ANDON demo page. Everything here is invented: the machines are
   the demo line's own, plus two that are not planned this shift. Times are seconds since midnight. */

import { MACHINES, NOW, SHIFT_END, SHIFT_START, counts } from "../data";

export type Button = "maintenance" | "material" | "other" | "help";
export type Call = { id: number; machine: string; button: Button; at: number; ack?: number; resolved?: number };
export type Closed = Call & { end: number; reason: string };
export type LogLine = { at: number; kind: "ok" | "warn" | "bad" | "info"; text: string };
/* t0: the real time (ms) at which the demo's clock started running from 10:42 */
export type AndonState = { t0: number | null; calls: Call[]; closed: Closed[]; log: LogLine[] };

export const BUTTONS: { id: Button; label: string; hint: string; team: string; reasons: string[] }[] = [
  { id: "maintenance", label: "Maintenance", hint: "Breakdown or fault", team: "Maintenance", reasons: ["Mechanical fault", "Electrical fault", "Sensor or setting"] },
  { id: "material", label: "Material", hint: "Shortage or problem", team: "Material", reasons: ["Material late", "Material out of spec", "Wrong material"] },
  { id: "other", label: "Other", hint: "Safety, quality, size change", team: "Supervisor", reasons: ["Size change", "Quality check", "Safety check"] },
  { id: "help", label: "Help", hint: "Machine keeps running", team: "Supervisor", reasons: ["Help given"] },
];
export const button = (id: Button) => BUTTONS.find((b) => b.id === id)!;
/* Help is a request, not a stoppage; Other goes straight to the supervisor, with no acknowledge step */
export const isStop = (c: Pick<Call, "button">) => c.button !== "help";
export const needsTeam = (c: Pick<Call, "button">) => c.button === "maintenance" || c.button === "material";

/* an unacknowledged call escalates: minutes in a plant (the limit is a setting), seconds here so a visitor sees it */
export const ESCALATE = 30;

/* targets are sample figures for a full shift */
export const TILES = [
  ...MACHINES.map((m) => ({ id: m.id, size: m.size, planned: true, target: m.size === "185/65 R15" ? 26 : 24 })),
  { id: "BM-07", size: "", planned: false, target: 0 },
  { id: "BM-08", size: "", planned: false, target: 0 },
];

const at = (h: number, m: number, s = 0) => (h * 60 + m) * 60 + s;

export const ANDON_START: AndonState = {
  t0: null,
  calls: [{ id: 1, machine: "BM-05", button: "material", at: at(10, 36), ack: at(10, 37, 20) }],
  closed: [
    { id: -1, machine: "BM-05", button: "maintenance", at: at(7, 36), ack: at(7, 37), resolved: at(7, 40), end: at(7, 41), reason: "Sensor or setting" },
    { id: -2, machine: "BM-04", button: "other", at: at(8, 50), end: at(8, 54), reason: "Quality check" },
  ],
  log: [
    { at: at(10, 37, 20), kind: "info", text: "BM-05: Material acknowledged the call." },
    { at: at(10, 36), kind: "bad", text: "BM-05 stopped. Material pressed." },
    { at: at(8, 54), kind: "ok", text: "BM-04 running again after 4 min. Reason: quality check." },
    { at: at(8, 50), kind: "bad", text: "BM-04 stopped. Other pressed." },
  ],
};

/* the demo's clock: starts at 10:42 and runs in real time, never past the end of the shift */
export const clockAt = (t0: number | null, now: number) =>
  t0 === null ? NOW * 60 : Math.min(SHIFT_END * 60, NOW * 60 + Math.max(0, Math.floor((now - t0) / 1000)));

export const mmss = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec) % 60).padStart(2, "0")}`;

/* one machine's shift so far: a stop counts from the press to the restart */
export function shiftOf(machine: string, target: number, a: AndonState, clock: number) {
  const open = a.calls.filter((c) => c.machine === machine && isStop(c));
  const done = a.closed.filter((c) => c.machine === machine && isStop(c));
  const down = open.reduce((n, c) => n + clock - c.at, 0) + done.reduce((n, c) => n + c.end - c.at, 0);
  const total = clock - SHIFT_START * 60;
  return {
    stops: open.length + done.length, down, total,
    availability: Math.round(((total - down) / total) * 100),
    output: counts(machine).counted,
    targetNow: Math.round((target * (total - down)) / ((SHIFT_END - SHIFT_START) * 60)),
  };
}
