"use client";

/* Digital ANDON: one press on a machine's button panel calls the right team, and everyone sees it live.
   Press, acknowledge, resolve, restart. Calls are kept in the demo store, so they survive a page change. */

import { useEffect, useState } from "react";
import { SHIFT_START, hhmm } from "../data";
import { useDemo } from "../store";
import { Card, Kpi, PageHead, Pill } from "../ui";
import { ANDON_START, BUTTONS, ESCALATE, TILES, button, clockAt, isStop, mmss, needsTeam, shiftOf, type AndonState, type Button, type Call, type LogLine } from "./calls";
import s from "../demo.module.css";
import a from "./andon.module.css";

const HOUR = 3600_000;
const tier = (c?: Call) => (!c ? "" : c.ack ? a.lit : a.blink);

export default function Andon() {
  const { st, set } = useDemo();
  const andon = st.andon;
  const [now, setNow] = useState(0);
  const [picked, setPicked] = useState("BM-04");
  const [reasons, setReasons] = useState<Record<number, string>>({});

  /* the clock starts on the first tick; a visit left open long ago starts again from the sample state */
  useEffect(() => {
    let first = true;
    const id = window.setInterval(() => {
      const t = Date.now();
      if (first) {
        first = false;
        set((x) => (x.andon.t0 === null ? { ...x, andon: { ...x.andon, t0: t } } : t - x.andon.t0 > HOUR ? { ...x, andon: { ...ANDON_START, t0: t } } : x));
      }
      setNow(t);
    }, 1000);
    return () => window.clearInterval(id);
  }, [set]);

  const clock = clockAt(andon.t0, now);
  /* every action is stamped with the time on the page's clock */
  const update = (f: (x: AndonState, at: number) => AndonState) => set((x) => ({ ...x, andon: f(x.andon, clock) }));
  const log = (x: AndonState, line: LogLine) => [line, ...x.log].slice(0, 12);

  const stopOf = (m: string) => andon.calls.find((c) => c.machine === m && isStop(c));
  const callOf = (m: string, b: Button) => andon.calls.find((c) => c.machine === m && c.button === b);
  const late = (c: Call) => needsTeam(c) && !c.ack && clock - c.at >= ESCALATE;

  const press = (b: Button) => update((x, at) => {
    if (x.calls.some((c) => c.machine === picked && (c.button === b || (b !== "help" && isStop(c))))) return x;
    const id = Math.max(0, ...x.calls.map((c) => c.id), ...x.closed.map((c) => c.id)) + 1;
    return {
      ...x, calls: [...x.calls, { id, machine: picked, button: b, at }],
      log: log(x, b === "help" ? { at, kind: "warn", text: `${picked} asked for help. Still running.` } : { at, kind: "bad", text: `${picked} stopped. ${button(b).label} pressed.` }),
    };
  });
  const acknowledge = (id: number) => update((x, at) => {
    const c = x.calls.find((k) => k.id === id);
    if (!c || c.ack) return x;
    const text = c.button === "help" ? `${c.machine}: supervisor on the way.` : `${c.machine}: ${button(c.button).team} acknowledged the call.`;
    return { ...x, calls: x.calls.map((k) => (k.id === id ? { ...k, ack: at } : k)), log: log(x, { at, kind: "info", text }) };
  });
  const resolve = (id: number) => update((x, at) => {
    const c = x.calls.find((k) => k.id === id);
    if (!c || c.resolved) return x;
    return { ...x, calls: x.calls.map((k) => (k.id === id ? { ...k, resolved: at } : k)), log: log(x, { at, kind: "info", text: `${c.machine}: ${button(c.button).team} marked it resolved.` }) };
  });
  const close = (id: number, reason: string) => update((x, at) => {
    const c = x.calls.find((k) => k.id === id);
    if (!c) return x;
    const text = c.button === "help" ? `${c.machine}: help request closed.` : `${c.machine} running again after ${mmss(at - c.at)}. Reason: ${reason.toLowerCase()}.`;
    return { ...x, calls: x.calls.filter((k) => k.id !== id), closed: [...x.closed, { ...c, end: at, reason }], log: log(x, { at, kind: "ok", text }) };
  });

  const planned = TILES.filter((m) => m.planned);
  const stopped = planned.filter((m) => stopOf(m.id)).length;
  const rows = planned.map((m) => ({ ...m, ...shiftOf(m.id, m.target, andon, clock) }));
  const down = rows.reduce((n, r) => n + r.down, 0);
  const calls = [...andon.calls].sort((x, y) => Number(isStop(y)) - Number(isStop(x)) || y.at - x.at);
  const stop = stopOf(picked);
  const help = callOf(picked, "help");
  const panelNote = stop
    ? stop.resolved || !needsTeam(stop) ? "Waiting for the supervisor to confirm the restart." : stop.ack ? `${button(stop.button).team} is on it. The light stays on.` : `${button(stop.button).team} has been alerted. The light blinks until someone acknowledges.`
    : help ? "Help is called. The machine keeps running." : "Running. Press a button to report a stoppage or ask for help.";

  return (
    <>
      <PageHead title="Digital ANDON"
        sub="One press at the machine lights its stack light, alerts the right team and starts the clock. Pick a machine, press a button on its panel, then follow the call until the machine is running again.">
        <span className={s.chip}>Sample data · {hhmm(clock / 60)}</span>
      </PageHead>

      <div className={`${s.kpis} ${s.kpis4}`}>
        <Kpi label="Running" value={planned.length - stopped} tone="green" sub="Making tyres now" />
        <Kpi label="Stopped" value={stopped} filled={stopped > 0} sub={stopped ? "Clock running since the press" : "No machine is stopped"} />
        <Kpi label="Not planned" value={TILES.length - planned.length} sub="No operator or target this shift" />
        <Kpi label="Downtime" value={`${Math.floor(down / 60)} min`} sub="All machines, this shift so far" />
      </div>

      <div className={s.gridMain}>
        <div className={a.col}>
          <Card title="Every machine, live">
            <div className={a.tiles} role="group" aria-label="Choose a machine">
              {TILES.map((m) => {
                const c = stopOf(m.id);
                const h = callOf(m.id, "help");
                if (!m.planned) return (
                  <div key={m.id} className={`${a.tile} ${a.idle}`}><b>{m.id}</b><strong>Not planned</strong><span>No target this shift</span></div>
                );
                return (
                  <button key={m.id} type="button" aria-pressed={picked === m.id} onClick={() => setPicked(m.id)}
                    className={`${a.tile} ${c ? a.stopped : ""} ${c && late(c) ? a.late : ""} ${picked === m.id ? a.picked : ""}`}>
                    <b>{m.id}{h && <em>Help</em>}</b>
                    <strong>{c ? mmss(clock - c.at) : "Running"}</strong>
                    <span>{c ? `${button(c.button).label} · ${c.resolved ? "resolved" : c.ack ? "acknowledged" : late(c) ? "escalated" : "waiting"}` : `${shiftOf(m.id, m.target, andon, clock).output} of ${m.target} tyres`}</span>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card title={`Open calls (${calls.length})`}>
            {!calls.length && <p className={s.muted}>No open calls. Every planned machine is running.</p>}
            <ul className={a.calls}>
              {calls.map((c) => {
                const b = button(c.button);
                const ready = c.button === "other" || !!c.resolved;
                const reason = reasons[c.id] ?? b.reasons[0];
                return (
                  <li key={c.id}>
                    <div>
                      <b>{c.machine} · {b.label}</b>
                      <span>{hhmm(c.at / 60)} · open {mmss(clock - c.at)}{c.ack && needsTeam(c) ? ` · answered in ${mmss(c.ack - c.at)}` : ""}</span>
                    </div>
                    <Pill tone={c.resolved ? "green" : c.ack ? "amber" : isStop(c) ? "red" : "grey"}>
                      {c.resolved ? "Resolved" : c.ack ? (isStop(c) ? "Acknowledged" : "On the way") : late(c) ? "Escalated" : "Waiting"}
                    </Pill>
                    <div className={a.act}>
                      {!isStop(c) ? (
                        <>
                          {!c.ack && <button type="button" className={s.btn} onClick={() => acknowledge(c.id)}>On my way</button>}
                          <button type="button" className={c.ack ? s.btn : s.btnGhost} onClick={() => close(c.id, "Help given")}>Close</button>
                        </>
                      ) : ready ? (
                        <>
                          <select className={a.reason} aria-label={`Reason for the stop on ${c.machine}`} value={reason} onChange={(e) => setReasons((r) => ({ ...r, [c.id]: e.target.value }))}>
                            {b.reasons.map((r) => <option key={r}>{r}</option>)}
                          </select>
                          <button type="button" className={s.btn} onClick={() => close(c.id, reason)}>Confirm restart</button>
                        </>
                      ) : c.ack ? <button type="button" className={s.btn} onClick={() => resolve(c.id)}>Mark resolved</button>
                        : <button type="button" className={s.btn} onClick={() => acknowledge(c.id)}>Acknowledge</button>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Card>
        </div>

        <section className={a.panel} aria-labelledby="panel-h">
          <div className={a.panelHead}><h2 id="panel-h">{picked}</h2><span>Button panel</span></div>
          <div className={a.panelBody}>
            <div className={a.buttons}>
              {BUTTONS.map((b) => {
                const c = callOf(picked, b.id);
                return (
                  <button key={b.id} type="button" className={a[b.id]} disabled={!!c || (b.id !== "help" && !!stop)} onClick={() => press(b.id)}>
                    <i className={tier(c)} aria-hidden="true" /><b>{b.label}</b><span>{b.hint}</span>
                  </button>
                );
              })}
            </div>
            <div className={a.stack} aria-hidden="true">
              {BUTTONS.map((b) => <i key={b.id} className={`${a[b.id]} ${tier(callOf(picked, b.id))}`} />)}
              <i className={`${a.run} ${stop ? "" : a.lit}`} />
            </div>
          </div>
          <p role="status">{panelNote}</p>
        </section>
      </div>

      <div className={s.gridMain}>
        <Card title="Shift report so far">
          <table className={`${s.table} ${a.report}`}>
            <thead><tr><th>Machine</th><th>Stops</th><th>Downtime</th><th>Availability</th><th>Output / target</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}><td>{r.id}</td><td>{r.stops}</td><td>{Math.floor(r.down / 60)} min</td><td>{r.availability}%</td><td>{r.output} / {r.targetNow}</td></tr>
              ))}
            </tbody>
          </table>
          <p className={s.muted}>From {hhmm(SHIFT_START)}. Output comes from the machine counters, and the target is adjusted for downtime. In the full system the report writes itself: one per machine and one for the department, as PDF or Excel.</p>
        </Card>
        <Card title="Latest activity">
          <ol className={s.feed}>
            {andon.log.slice(0, 6).map((e, i) => (
              <li key={`${e.at}-${i}`} className={s["f_" + e.kind]}><time>{hhmm(e.at / 60)}</time><span>{e.text}</span></li>
            ))}
          </ol>
        </Card>
      </div>

      <Card title="How a call works">
        <ol className={s.howSteps}>
          <li><b>Press</b><span>Maintenance, Material and Other report a stoppage. Help calls someone while the machine keeps running.</span></li>
          <li><b>Acknowledge</b><span>The team answers from a laptop or phone. A call nobody answers escalates: after {ESCALATE} seconds in this demo, after a set number of minutes in a plant.</span></li>
          <li><b>Resolve</b><span>The team marks the problem fixed. Response and recovery times are saved.</span></li>
          <li><b>Restart</b><span>The supervisor picks the reason and confirms the restart. The tile goes green and the downtime clock stops.</span></li>
        </ol>
        <p className={s.muted}>If a machine shows Running but its counter has stopped moving, Tyode flags an unreported stop. If the network drops, the panel keeps every press and sends it when the connection is back.</p>
      </Card>
    </>
  );
}
