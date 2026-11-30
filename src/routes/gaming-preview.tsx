import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/gaming-preview")({
  beforeLoad: () => {
    if (!import.meta.env.DEV) throw notFound();
  },
  component: GamingPreview,
});
function GamingPreview() {
  const [open, setOpen] = useState(false);
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-2xl space-y-5">
        <p className="text-sm text-slate-400">Synthetic pilot · Platform preview</p>
        <h1 className="text-3xl font-bold">Gaming controls</h1>
        <section className="space-y-4 rounded-2xl border border-slate-700 bg-slate-900 p-5">
          <label className="flex items-center justify-between gap-4">
            Open global gaming gate
            <input
              type="checkbox"
              checked={open}
              onChange={(event) => setOpen(event.target.checked)}
            />
          </label>
          <p role="status">
            {open
              ? "One synthetic restaurant is eligible in this preview."
              : "Gaming is blocked for all restaurants."}
          </p>
        </section>
        <p className="text-sm text-slate-400">Preview settings reset on refresh.</p>
      </div>
    </main>
  );
}
