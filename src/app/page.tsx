// src/app/page.tsx
export default function Home() {
  return (
    <div className="space-y-20">
      {/* Hero */}
      <section id="hero-cta" className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
            AI-Native Audience Engagement
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Nexus – The Unified AI Engagement Platform
          </h1>
          <p className="text-sm text-slate-300 sm:text-base">
            Offline-first, AI-native engagement that turns every townhall, classroom, and
            live stream into a single interactive layer – polls, Q&amp;A, emotional
            insights, and whiteboards in one place.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-400"
            >
              Get started free
            </a>
            <a
              href="#product"
              className="rounded-md border border-slate-600 px-4 py-2 text-sm font-medium text-slate-100 hover:border-slate-400"
            >
              Watch product overview
            </a>
          </div>
          <p className="text-xs text-slate-400">
            Unlimited participants on the free tier. Built for townhalls, lectures, and
            10k+ events.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Modes
          </p>
          <ul className="mt-3 space-y-3 text-sm text-slate-200">
            <li>
              <span className="font-semibold text-indigo-300">Executive</span> – townhalls
              and leadership Q&amp;A with AI clustering and sentiment.
            </li>
            <li>
              <span className="font-semibold text-indigo-300">Spark</span> – workshops,
              hackathons, and events with reactions, polls, and gamification.
            </li>
            <li>
              <span className="font-semibold text-indigo-300">Canvas</span> – whiteboards
              and sticky-note style brainstorming for classrooms and teams.
            </li>
          </ul>
          <p className="mt-4 text-xs text-slate-400">
            One platform that adapts to corporate, events, and education contexts.
          </p>
        </div>
      </section>

      {/* Why Nexus is #1 */}
      <section id="product" className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Why Nexus is #1
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Most tools are fragile under network stress and limited to basic polls. Nexus
            combines offline-first continuity, emotional analytics, and mode-based
            adaptability in a single unified platform.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/70 text-sm">
          <table className="min-w-full border-separate border-spacing-0">
            <thead>
              <tr className="bg-slate-900">
                <th className="border-b border-slate-800 px-4 py-3 text-left font-medium">
                  Capability
                </th>
                <th className="border-b border-slate-800 px-4 py-3 text-left font-medium">
                  Nexus
                </th>
                <th className="border-b border-slate-800 px-4 py-3 text-left font-medium">
                  Typical tools
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-800/60">
                <td className="px-4 py-3 text-slate-300">Offline-first continuity</td>
                <td className="px-4 py-3 text-slate-100">
                  Mesh networking + buffering keep Q&amp;A and polls alive through Wi‑Fi
                  drops, then sync automatically.
                </td>
                <td className="px-4 py-3 text-slate-400">
                  Cloud-only; sessions freeze or fail when venue networks spike.
                </td>
              </tr>
              <tr className="border-t border-slate-800/60">
                <td className="px-4 py-3 text-slate-300">Emotional analytics</td>
                <td className="px-4 py-3 text-slate-100">
                  Voice/video Q&amp;A with tone, intent, and sentiment insights.
                </td>
                <td className="px-4 py-3 text-slate-400">
                  Text-only questions with basic positive/negative tagging.
                </td>
              </tr>
              <tr className="border-t border-slate-800/60">
                <td className="px-4 py-3 text-slate-300">Mode-based UX</td>
                <td className="px-4 py-3 text-slate-100">
                  Executive, Spark, and Canvas modes tuned for corporate, events, and
                  education.
                </td>
                <td className="px-4 py-3 text-slate-400">
                  One-size-fits-all session type across all use cases.
                </td>
              </tr>
              <tr className="border-t border-slate-800/60">
                <td className="px-4 py-3 text-slate-300">Free tier</td>
                <td className="px-4 py-3 text-slate-100">
                  Unlimited participants with core engagement features.
                </td>
                <td className="px-4 py-3 text-slate-400">
                  Hard limits on participants, questions, or slides.
                </td>
              </tr>
              <tr className="border-t border-slate-800/60">
                <td className="px-4 py-3 text-slate-300">Migration</td>
                <td className="px-4 py-3 text-slate-100">
                  Migration wizard to import libraries from Slido, Mentimeter, and
                  Kahoot.
                </td>
                <td className="px-4 py-3 text-slate-400">
                  Manual recreation of questions and workflows.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Features */}
      <section id="solutions" className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Built for events, corporate, and education
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Nexus is the interaction layer for conferences, townhalls, and classrooms –
            replacing fragmented polling tools with a single AI-native platform.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
            <h3 className="text-sm font-semibold text-indigo-300">
              Events &amp; conferences
            </h3>
            <p className="mt-2 text-xs text-slate-300">
              Handle 10k+ attendees with OBS overlays, live Q&amp;A, and resilient
              engagement that survives hotel Wi‑Fi.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
            <h3 className="text-sm font-semibold text-indigo-300">Corporate</h3>
            <p className="mt-2 text-xs text-slate-300">
              Run townhalls and all-hands with SSO, compliance controls, and AI insights
              that show what employees really care about.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
            <h3 className="text-sm font-semibold text-indigo-300">Education</h3>
            <p className="mt-2 text-xs text-slate-300">
              Give teachers a free, LMS-ready engagement layer that works across lectures,
              coaching, and digital learning.
            </p>
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Ready to make Nexus your #1 engagement layer?
        </h2>
        <p className="text-sm text-slate-300">
          Share a few details and the Nexus team will reach out with a tailored walkthrough
          for your events, company, or institution.
        </p>
        <form className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1 text-sm">
            <label className="text-slate-300">Name</label>
            <input
              className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-indigo-500"
              placeholder="Your full name"
            />
          </div>
          <div className="flex flex-col gap-1 text-sm">
            <label className="text-slate-300">Work email</label>
            <input
              className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-indigo-500"
              placeholder="you@company.com"
            />
          </div>
          <div className="flex flex-col gap-1 text-sm">
            <label className="text-slate-300">Organisation</label>
            <input
              className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-indigo-500"
              placeholder="Company / school / event brand"
            />
          </div>
          <div className="flex flex-col gap-1 text-sm">
            <label className="text-slate-300">Primary use case</label>
            <select className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-indigo-500">
              <option>Events & conferences</option>
              <option>Corporate townhalls</option>
              <option>Education & classrooms</option>
              <option>Other</option>
            </select>
          </div>
          <div className="md:col-span-2 flex flex-col gap-1 text-sm">
            <label className="text-slate-300">What are you planning?</label>
            <textarea
              rows={3}
              className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-indigo-500"
              placeholder="Tell us about your next event, townhall, or class."
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="button"
              className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-400"
            >
              Submit interest
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
