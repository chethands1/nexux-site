// src/app/pricing/page.tsx
export default function PricingPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Pricing that scales from first class to global townhall
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Start free with unlimited participants, then upgrade to Pro, Events, or
          Enterprise when you need deeper AI, support, and guarantees.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-4">
        {/* Free */}
        <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h2 className="text-sm font-semibold text-indigo-300">Free</h2>
          <p className="mt-1 text-xs text-slate-300">
            Perfect for teachers, creators, and small teams trying Nexus.
          </p>
          <p className="mt-4 text-2xl font-bold">$0</p>
          <p className="text-xs text-slate-400">forever</p>
          <ul className="mt-4 space-y-2 text-xs text-slate-200">
            <li>Unlimited participants</li>
            <li>Live polls, Q&amp;A, reactions</li>
            <li>Up to 3 simultaneous events</li>
            <li>Basic analytics</li>
            <li>Community support</li>
          </ul>
          <button className="mt-4 rounded-md bg-slate-100 px-3 py-2 text-xs font-medium text-slate-900 hover:bg-white">
            Get started free
          </button>
        </div>

        {/* Pro */}
        <div className="flex flex-col rounded-2xl border border-indigo-500 bg-slate-900 p-5 shadow-lg shadow-indigo-500/30">
          <h2 className="text-sm font-semibold text-indigo-300">Pro</h2>
          <p className="mt-1 text-xs text-slate-300">
            For power users and teams running recurring sessions.
          </p>
          <p className="mt-4 text-2xl font-bold">$8–12</p>
          <p className="text-xs text-slate-400">per user / month</p>
          <ul className="mt-4 space-y-2 text-xs text-slate-200">
            <li>Everything in Free</li>
            <li>AI clustering &amp; sentiment analysis</li>
            <li>Video / voice Q&amp;A</li>
            <li>Advanced analytics dashboards</li>
            <li>Custom branding</li>
            <li>Up to 5 simultaneous events</li>
            <li>Email support</li>
          </ul>
          <button className="mt-4 rounded-md bg-indigo-500 px-3 py-2 text-xs font-medium text-white hover:bg-indigo-400">
            Talk to sales
          </button>
        </div>

        {/* Events */}
        <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h2 className="text-sm font-semibold text-indigo-300">Events</h2>
          <p className="mt-1 text-xs text-slate-300">
            High-impact conferences and broadcasts with thousands of attendees.
          </p>
          <p className="mt-4 text-2xl font-bold">$1k–5k</p>
          <p className="text-xs text-slate-400">per event</p>
          <ul className="mt-4 space-y-2 text-xs text-slate-200">
            <li>Everything in Pro</li>
            <li>10k+ attendee readiness</li>
            <li>Dedicated event coordinator</li>
            <li>Guaranteed uptime SLA</li>
            <li>Advanced engagement reporting</li>
            <li>Priority support</li>
          </ul>
          <button className="mt-4 rounded-md bg-slate-100 px-3 py-2 text-xs font-medium text-slate-900 hover:bg-white">
            Contact events team
          </button>
        </div>

        {/* Enterprise */}
        <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h2 className="text-sm font-semibold text-indigo-300">Enterprise</h2>
          <p className="mt-1 text-xs text-slate-300">
            Company‑wide deployment for internal communications at scale.
          </p>
          <p className="mt-4 text-2xl font-bold">$50k–200k</p>
          <p className="text-xs text-slate-400">per year</p>
          <ul className="mt-4 space-y-2 text-xs text-slate-200">
            <li>SSO / SAML</li>
            <li>Compliance &amp; audit logging</li>
            <li>Custom data governance</li>
            <li>Dedicated success manager</li>
            <li>API &amp; SDK access</li>
            <li>Tailored onboarding</li>
          </ul>
          <button className="mt-4 rounded-md bg-slate-100 px-3 py-2 text-xs font-medium text-slate-900 hover:bg-white">
            Contact sales
          </button>
        </div>
      </section>
    </div>
  );
}
