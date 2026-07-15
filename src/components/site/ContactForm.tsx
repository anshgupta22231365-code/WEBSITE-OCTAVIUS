import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    setTimeout(() => setState("sent"), 700);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
            Name
          </span>
          <input
            required
            type="text"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-electric/60"
            placeholder="Marcus Aurelius"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
            Email
          </span>
          <input
            required
            type="email"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-electric/60"
            placeholder="marcus@empire.com"
          />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
          Company
        </span>
        <input
          type="text"
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-electric/60"
          placeholder="Your organization"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
          What do you want to automate?
        </span>
        <textarea
          required
          rows={4}
          className="resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-electric/60"
          placeholder="Tell us about your workflows, scale, and goals."
        />
      </label>
      <button
        disabled={state !== "idle"}
        type="submit"
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-obsidian transition-all hover:bg-electric disabled:opacity-70"
      >
        {state === "idle" && (
          <>
            Request an audit <span aria-hidden>→</span>
          </>
        )}
        {state === "sending" && "Sending…"}
        {state === "sent" && "Received — we'll be in touch"}
      </button>
    </form>
  );
}
