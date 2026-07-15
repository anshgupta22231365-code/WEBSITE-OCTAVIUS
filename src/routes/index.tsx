import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-neural.jpg";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Octavius AI — A new AI consultancy for the autonomous era" },
      {
        name: "description",
        content:
          "Octavius AI is a newly founded AI consultancy building autonomous agents and AI-powered workflows. Now accepting founding partners.",
      },
      { property: "og:title", content: "Octavius AI — A new AI consultancy" },
      {
        property: "og:description",
        content:
          "Newly founded AI consultancy building autonomous agents and AI workflows. Now accepting founding partners.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Octavius AI",
          foundingDate: new Date().getFullYear().toString(),
          description:
            "A newly founded AI consultancy building autonomous agents and AI-powered workflows.",
          url: "/",
        }),
      },
    ],
  }),
});

const services = [
  {
    tag: "C",
    accent: "electric",
    title: "Strategic Consultancy",
    body: "Pragmatic AI roadmaps for teams shipping their first agentic feature. We help you pick the right models, guardrails, and integrations.",
  },
  {
    tag: "A",
    accent: "amethyst",
    title: "Autonomous Agents",
    body: "Custom-built agents for research, support, and operations — designed around your workflows, not a template.",
  },
  {
    tag: "W",
    accent: "white",
    title: "Workflow Automation",
    body: "End-to-end automation that bridges the SaaS tools and databases your team already relies on.",
  },
  {
    tag: "P",
    accent: "electric",
    title: "Premium Web & Product",
    body: "Modern, fast, SEO-ready product surfaces built with Next.js and TypeScript to showcase your AI.",
  },
  {
    tag: "M",
    accent: "amethyst",
    title: "Custom Model Tuning",
    body: "Fine-tuning open-weight models on your domain data so your agents speak your team's language.",
  },
  {
    tag: "O",
    accent: "white",
    title: "Ops & Observability",
    body: "Evaluations, logging, and guardrails so the agents we ship together stay reliable in production.",
  },
];

const agents = [
  {
    name: "Atlas",
    role: "Research & Synthesis",
    description:
      "A concept agent that turns long documents into cited, decision-ready briefs.",
  },
  {
    name: "Praetor",
    role: "Sales Operations",
    description:
      "A prototype agent that qualifies inbound leads and drafts personalized outreach.",
  },
  {
    name: "Vesta",
    role: "Support Concierge",
    description:
      "An in-development agent that handles tier-1 support in your brand voice.",
  },
  {
    name: "Forge",
    role: "Engineering Copilot",
    description:
      "An experimental agent for triaging issues and scaffolding features against your repo.",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery",
    body: "A short, fixed-scope week to map your workflows, systems, and what a first win looks like.",
  },
  {
    step: "02",
    title: "Blueprint",
    body: "A concrete proposal covering agents, models, integrations, and guardrails.",
  },
  {
    step: "03",
    title: "Build",
    body: "Iterative development with weekly demos — no six-month black boxes.",
  },
  {
    step: "04",
    title: "Scale",
    body: "Handover, observability, and continuous tuning as your operation grows.",
  },
];

const pricing = [
  {
    name: "Advisory",
    price: "$4k",
    cadence: "/ month",
    description:
      "Fractional AI leadership for teams shaping their first agentic strategy.",
    features: [
      "Weekly strategy sessions",
      "Architecture & vendor reviews",
      "Prompt & model audits",
      "Async Slack channel",
    ],
    highlighted: false,
  },
  {
    name: "Pilot Build",
    price: "$18k",
    cadence: "/ pilot",
    description:
      "A focused 4–6 week engagement to ship your first production-ready agent.",
    features: [
      "Discovery + blueprint week",
      "One production agent, end-to-end",
      "Integrations with your stack",
      "30-day post-launch support",
    ],
    highlighted: true,
  },
  {
    name: "Partnership",
    price: "Custom",
    cadence: "",
    description:
      "For founding partners who want a long-term relationship as we grow together.",
    features: [
      "Multi-agent roadmap",
      "Dedicated build capacity",
      "Founder-level access",
      "Preferential pricing lock",
    ],
    highlighted: false,
  },
];

function Home() {
  return (
    <div
      id="top"
      className="min-h-screen bg-obsidian text-slate-200 selection:bg-electric/30"
    >
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-24 pb-20 md:pt-32">
        <div className="hero-radial pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]" />
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-electric/20 bg-electric/5 px-3 py-1 text-xs font-medium text-electric">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
            </span>
            Now accepting founding partners
          </div>
          <h1 className="mb-8 text-balance font-serif text-5xl leading-[1.05] text-white md:text-7xl lg:text-8xl">
            Architecting the
            <br />
            <span className="font-light italic text-slate-400">
              Autonomous
            </span>{" "}
            Future
          </h1>
          <p className="mx-auto mb-12 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 md:text-lg">
            Octavius AI is a newly founded consultancy building autonomous
            agents and AI-powered workflows. We're taking on a small number of
            founding partners this quarter — at founder-friendly rates, with
            direct access to the people building your systems.
          </p>
          <div className="mb-20 flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-obsidian transition-colors hover:bg-electric"
            >
              Become a founding partner
            </a>
            <a
              href="#agents"
              className="rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/5"
            >
              See what we're building
            </a>
          </div>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl outline outline-1 outline-white/10 shadow-2xl">
            <img
              src={heroImg}
              alt="Neural network pathways visualization"
              width={1600}
              height={800}
              className="aspect-[21/9] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-white/5 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric">
                What we do
              </span>
              <h2 className="font-serif text-4xl text-white md:text-5xl">
                A small studio. The full AI stack.
              </h2>
              <p className="mt-4 text-slate-400">
                We're a lean team focused on shipping real, working agents — not
                slide decks. Here's where we can help today.
              </p>
            </div>
            <a
              href="#contact"
              className="group flex items-center gap-2 text-sm font-medium text-electric transition-all hover:gap-3"
            >
              Start a conversation <span className="text-lg">→</span>
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const ring =
                s.accent === "electric"
                  ? "hover:border-electric/30"
                  : s.accent === "amethyst"
                    ? "hover:border-amethyst/30"
                    : "hover:border-white/20";
              const tagBg =
                s.accent === "electric"
                  ? "bg-electric/10 text-electric"
                  : s.accent === "amethyst"
                    ? "bg-amethyst/10 text-amethyst"
                    : "bg-white/10 text-white";
              return (
                <div
                  key={s.title}
                  className={`group rounded-3xl border border-white/5 bg-white/[0.02] p-8 transition-all ${ring}`}
                >
                  <div
                    className={`mb-6 grid size-12 place-items-center rounded-xl font-bold transition-transform group-hover:scale-110 ${tagBg}`}
                  >
                    {s.tag}
                  </div>
                  <h3 className="mb-3 text-xl font-medium text-white">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {s.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Agents */}
      <section
        id="agents"
        className="border-t border-white/5 bg-slate-900/40 px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric">
              In the lab
            </span>
            <h2 className="font-serif text-4xl text-white md:text-5xl">
              The agents we're prototyping.
            </h2>
            <p className="mt-4 text-slate-400">
              These are the reference designs we're currently building — think
              of them as starting points we tailor for each founding partner.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {agents.map((a) => (
              <div
                key={a.name}
                className="group flex items-start gap-6 rounded-3xl border border-white/5 bg-white/[0.02] p-8 transition-all hover:border-electric/30"
              >
                <div className="relative shrink-0">
                  <div className="size-14 rounded-2xl bg-gradient-to-br from-electric to-amethyst shadow-[0_0_24px_rgba(56,189,248,0.35)]" />
                  <span className="absolute inset-0 grid place-items-center font-serif text-lg text-white">
                    {a.name[0]}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-serif text-2xl text-white">{a.name}</h3>
                    <span className="text-xs uppercase tracking-widest text-electric">
                      {a.role}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {a.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder note (replaces case study) */}
      <section id="portfolio" className="border-t border-white/5 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric">
            A note from the founder
          </span>
          <blockquote className="font-serif text-3xl leading-tight text-white md:text-5xl">
            <span className="italic text-slate-400">“</span>
            Octavius exists because most AI work today ends in a demo. We
            started this studio to actually ship — small, sharp engagements that
            put a working agent in front of real users. If that's the kind of
            partner you're looking for, we should talk.
            <span className="italic text-slate-400">”</span>
          </blockquote>
          <div className="mt-10 flex items-center gap-4">
            <div className="size-12 rounded-full bg-gradient-to-br from-electric to-amethyst" />
            <div>
              <div className="text-sm font-semibold text-white">
                The Octavius team
              </div>
              <div className="text-xs text-slate-400">
                Founded {new Date().getFullYear()}
              </div>
            </div>
          </div>
          <div className="mt-16 grid gap-6 border-t border-white/5 pt-10 sm:grid-cols-3">
            <div>
              <div className="font-serif text-3xl text-white">Day 1</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-slate-500">
                Founding cohort open
              </div>
            </div>
            <div>
              <div className="font-serif text-3xl text-white">3 slots</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-slate-500">
                Pilot partners this quarter
              </div>
            </div>
            <div>
              <div className="font-serif text-3xl text-white">4–6 wks</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-slate-500">
                From kickoff to first agent
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section
        id="process"
        className="border-t border-white/5 bg-slate-900/40 px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric">
              How we work
            </span>
            <h2 className="font-serif text-4xl text-white md:text-5xl">
              A methodology, not a pitch.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <div
                key={p.step}
                className="rounded-3xl border border-white/5 bg-white/[0.02] p-8"
              >
                <div className="mb-6 font-serif text-4xl text-gradient-electric">
                  {p.step}
                </div>
                <h3 className="mb-3 text-xl font-medium text-white">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-white/5 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric">
              Founding partner rates
            </span>
            <h2 className="font-serif text-4xl text-white md:text-5xl">
              Priced to start together.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              These are launch-year rates for our first cohort of partners.
              They'll go up as we grow — early partners keep their pricing.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {pricing.map((p) => (
              <div
                key={p.name}
                className={`relative flex flex-col rounded-3xl border p-8 transition-all ${
                  p.highlighted
                    ? "border-electric/40 bg-electric/[0.04] shadow-[0_0_60px_rgba(56,189,248,0.08)]"
                    : "border-white/5 bg-white/[0.02]"
                }`}
              >
                {p.highlighted && (
                  <span className="absolute -top-3 left-8 rounded-full bg-electric px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-obsidian">
                    Recommended start
                  </span>
                )}
                <div className="mb-6">
                  <h3 className="font-serif text-2xl text-white">{p.name}</h3>
                  <p className="mt-2 text-sm text-slate-400">{p.description}</p>
                </div>
                <div className="mb-8 flex items-baseline gap-1">
                  <span className="font-serif text-5xl text-white">
                    {p.price}
                  </span>
                  <span className="text-sm text-slate-500">{p.cadence}</span>
                </div>
                <ul className="mb-8 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-slate-300"
                    >
                      <svg
                        className="mt-0.5 size-4 shrink-0 text-electric"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`w-full rounded-full py-3 text-center text-sm font-semibold transition-colors ${
                    p.highlighted
                      ? "bg-white text-obsidian hover:bg-electric"
                      : "border border-white/10 text-white hover:bg-white/5"
                  }`}
                >
                  Start with {p.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="border-t border-white/5 bg-slate-900/40 px-6 py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
          <div>
            <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric">
              Contact
            </span>
            <h2 className="font-serif text-4xl text-white md:text-6xl">
              Let's build
              <br />
              <span className="italic text-slate-400">something real.</span>
            </h2>
            <p className="mt-6 max-w-md text-slate-400">
              We reply to every serious inquiry personally, usually within one
              business day. Tell us a little about what you want to automate.
            </p>
            <div className="mt-10 space-y-4 text-sm text-slate-300">
              <div>
                <div className="text-xs uppercase tracking-widest text-slate-500">
                  Direct
                </div>
                <a
                  href="mailto:hello@octavius.ai"
                  className="mt-1 block text-lg text-white hover:text-electric"
                >
                  hello@octavius.ai
                </a>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-slate-500">
                  Working
                </div>
                <div className="mt-1">Remote-first · Global</div>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/5 bg-white/[0.02] p-8 md:p-10">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
