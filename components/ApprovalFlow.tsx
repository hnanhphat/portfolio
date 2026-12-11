"use client";

import { useState } from "react";
import { useLang } from "./LangProvider";

const steps = ["PIC", "Lead", "Head", "Finance"];

type Event = { kind: "approved" } | { kind: "step"; from: string; to: string } | { kind: "back"; from: string; to: string };

export default function ApprovalFlow() {
  const { c } = useLang();
  const t = c.approval;
  const [done, setDone] = useState(0);
  const [event, setEvent] = useState<Event | null>(null);
  const complete = done === steps.length;

  const approve = () => {
    const next = done + 1;
    setDone(next);
    setEvent(next === steps.length ? { kind: "approved" } : { kind: "step", from: steps[done], to: steps[next] });
  };

  const sendBack = () => {
    if (done === 0) return;
    setDone(done - 1);
    setEvent({ kind: "back", from: steps[done], to: steps[done - 1] });
  };

  const reset = () => {
    setDone(0);
    setEvent(null);
  };

  const status = complete ? t.approved : t.waitingFor(steps[done]);
  const note = !event
    ? t.submitted(steps[0])
    : event.kind === "approved"
      ? t.allApproved
      : event.kind === "step"
        ? t.stepApproved(event.from, event.to)
        : t.sentBack(event.from, event.to);

  return (
    <div className="rounded-lg border border-white/15 bg-[#111a30] p-5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">{t.title}</h3>
        <span className="text-xs text-white/60">{t.example}</span>
      </div>

      <ol className="mt-5 grid grid-cols-4 gap-2">
        {steps.map((s, i) => {
          const state = i < done ? "done" : i === done && !complete ? "current" : "waiting";
          return (
            <li key={s} className="min-w-0">
              <div
                className={`h-1 rounded-full transition-colors duration-300 ${
                  state === "waiting" ? "bg-white/15" : state === "current" ? "bg-[#e8b866]/45" : "bg-[#e8b866]"
                }`}
              />
              <p className="mt-2 text-sm font-medium">{s}</p>
              <p className="text-xs text-white/60">
                {state === "done" ? t.approved : state === "current" ? t.pending : t.waiting}
              </p>
            </li>
          );
        })}
      </ol>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={complete}
          onClick={approve}
          className="btn h-10 bg-[#f4d98e] text-[#0a0f1d] hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#f4d98e]"
        >
          {complete ? t.approved : t.approveAs(steps[done])}
        </button>
        <button
          type="button"
          disabled={complete || done === 0}
          onClick={sendBack}
          className="btn h-10 border border-white/30 text-white hover:border-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/30"
        >
          {t.sendBack}
        </button>
        <button
          type="button"
          disabled={done === 0 && event === null}
          onClick={reset}
          className="u h-10 text-sm text-white/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t.reset}
        </button>
      </div>

      <div className="mt-4 text-sm" aria-live="polite">
        <p className="font-medium">
          {t.request}: {status}
        </p>
        <p className="mt-0.5 text-white/60">{note}</p>
      </div>
    </div>
  );
}
