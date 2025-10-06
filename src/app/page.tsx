const features = [
  "Overlay two rosters and spot mutual downtime instantly",
  "Capture shifts online or offline with automatic sync",
  "Plan together with templates, repeats, and smart suggestions",
];

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-50">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#6366f166,_transparent_60%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-24 sm:px-10 lg:px-12">
        <section className="space-y-8 text-center sm:text-left">
          <div className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200 sm:justify-start">
            <span aria-hidden="true">•</span>
            Coming soon
          </div>
          <div className="space-y-4">
            <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Make time together a priority with ShiftSync
            </h1>
            <p className="text-balance text-lg text-slate-200 sm:text-xl">
              Coordinate shift work, highlight overlapping free time, and turn empty calendar blocks
              into moments that matter.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/40 transition hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Join the launch list
            </a>
            <p className="text-sm text-slate-300">
              Private beta kicks off soon — reserve a spot for you and your partner.
            </p>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-xl shadow-black/50 backdrop-blur lg:grid-cols-3 lg:gap-8 lg:p-10">
          {features.map((feature) => (
            <article key={feature} className="flex flex-col gap-3">
              <div className="inline-flex size-10 items-center justify-center rounded-full bg-indigo-500/40 text-indigo-50">
                <span aria-hidden="true">★</span>
              </div>
              <p className="text-base text-slate-200">{feature}</p>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 text-center text-sm text-slate-300 shadow-inner shadow-black/40 backdrop-blur sm:text-left">
          <h2 className="text-lg font-semibold text-slate-100">What&apos;s next?</h2>
          <p className="mt-3 text-sm text-slate-300">
            We&apos;re building authentication, shared households, mutual free-time insights,
            offline-first shift capture, and more. Follow along as ShiftSync evolves into your go-to
            coordination hub.
          </p>
        </section>
      </div>
    </main>
  );
}
