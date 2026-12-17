const pillars = [
  {
    title: 'Constraint-aware matching',
    description:
      'Set one-way or mutual pair restrictions so partners, housemates, or last year’s matches are never paired.',
    accent: 'No silent rule bypasses',
  },
  {
    title: 'Private by architecture',
    description:
      'Only you can reveal your assigned recipient and view their wishlist. Even event organizers cannot read the full mapping.',
    accent: 'Server-enforced access',
  },
  {
    title: 'Minimum-disruption recovery',
    description:
      'If someone drops out after the draw, the system bridges or repairs the smallest affected subset instead of scrambling everyone.',
    accent: 'Atomic versioned updates',
  },
];

const steps = [
  {
    step: '01',
    title: 'Create an event & invite',
    detail: 'Set your gift budget, currency, and exchange deadline, then share a secure invite link.',
  },
  {
    step: '02',
    title: 'Add wishlists & pairs',
    detail: 'Participants list gift ideas privately while the organizer configures excluded pairs.',
  },
  {
    step: '03',
    title: 'Draw & reveal privately',
    detail: 'Generate a validated one-to-one draw where each participant unlocks only their own match.',
  },
];

export default function LandingPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-cream-300 bg-gradient-to-b from-cream-50 via-cream-100 to-cream-200/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-12 lg:items-center lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cranberry-600/20 bg-cranberry-100 px-3.5 py-1 text-xs font-semibold tracking-wide text-cranberry-700">
              <span className="h-1.5 w-1.5 rounded-full bg-cranberry-600" aria-hidden="true" />
              Designed for cross-city friend groups &amp; families
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-forest-950 sm:text-5xl">
              Gift exchanges without awkward pairings, leaks, or chaotic redraws.
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-forest-800">
              Secret Santa, Sorted handles budgets, private wishlists, prohibited pairs, and
              late participant withdrawals while keeping every assignment strictly private.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-cream-50 shadow-sm transition hover:bg-forest-800 focus:outline-none focus:ring-2 focus:ring-forest-700 focus:ring-offset-2"
              >
                See how it works
              </a>
              <a
                href="#guarantees"
                className="inline-flex items-center justify-center rounded-full border border-forest-900/20 bg-cream-50 px-6 py-3 text-sm font-semibold text-forest-900 transition hover:bg-cream-200 focus:outline-none focus:ring-2 focus:ring-forest-700 focus:ring-offset-2"
              >
                Privacy guarantees
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-forest-900/15 bg-forest-900 p-7 text-cream-50 shadow-xl">
              <div className="flex items-center justify-between border-b border-cream-50/15 pb-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-500">
                  Exchange summary
                </span>
                <span className="rounded-full bg-forest-800 px-3 py-1 text-xs font-medium text-cream-100">
                  Verified invariants
                </span>
              </div>

              <dl className="mt-6 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-sm text-cream-200">Self-assignments</dt>
                  <dd className="text-sm font-semibold text-cream-50">Always blocked</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-sm text-cream-200">Organizer visibility</dt>
                  <dd className="text-sm font-semibold text-cream-50">Own match only</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-sm text-cream-200">Dropout recovery</dt>
                  <dd className="text-sm font-semibold text-cream-50">Direct bridge first</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-sm text-cream-200">Draw persistence</dt>
                  <dd className="text-sm font-semibold text-cream-50">All-or-nothing</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="guarantees" className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-forest-950">
            Built for trust from the first invite
          </h2>
          <p className="mt-3 text-base text-forest-800">
            Every rule—from who can view a wishlist to how a late withdrawal is repaired—is
            validated on the server before anything is saved.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-cream-300 bg-cream-50 p-6 shadow-sm transition hover:border-forest-700/30"
            >
              <span className="inline-block rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-600">
                {pillar.accent}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-forest-950">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-forest-800">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="border-t border-cream-300 bg-cream-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-3xl font-semibold text-forest-950">
            How an exchange runs
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {steps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-cream-300 bg-cream-100 p-6"
              >
                <span className="font-display text-2xl font-semibold text-cranberry-600">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-forest-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-800">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
