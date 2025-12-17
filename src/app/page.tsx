import {
  AppleMusicLogo,
  AudiomackLogo,
  BoomplayLogo,
  SpotifyLogo,
  YouTubeMusicLogo,
} from "@/components/dspLogos";
import { Card, Pill, Section, Stat } from "@/components/landingSections";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#07070B] text-white">
      {/* Background: grid + aurora + vignette (distinct from AMUSE) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-[-140px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(124,58,237,0.85),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(34,211,238,0.70),transparent_55%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-20 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(255,214,0,0.70),transparent_58%),radial-gradient(circle_at_60%_65%,rgba(251,113,133,0.50),transparent_58%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_55%),linear-gradient(to_bottom,rgba(7,7,11,0.15),rgba(7,7,11,0.92))]"
        aria-hidden="true"
      />

      <div className="relative">
        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#07070B]/70 backdrop-blur">
          <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between px-6 py-4 sm:px-8">
            <a href="#" className="group inline-flex items-center gap-2" aria-label="Artivate Digital home">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15 backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFD600]" />
            </span>
            <span className="text-base font-semibold tracking-wide text-white">
              Artivate <span className="text-white/70">Digital</span>
            </span>
          </a>

            <nav className="hidden items-center gap-6 text-sm font-medium text-white/75 lg:flex">
            <a className="hover:text-white" href="#features">
              Distribution
            </a>
            <a className="hover:text-white" href="#monetization">
              Content ID
            </a>
            <a className="hover:text-white" href="#pricing">
              Pricing
            </a>
            <a className="hover:text-white" href="#faq">
              Help
            </a>
            </nav>

            <div className="flex items-center gap-3">
            <a className="hidden text-sm font-medium text-white/70 hover:text-white sm:block" href="#pricing">
              Sign in
            </a>
            <a
              className="inline-flex h-10 items-center justify-center rounded-xl bg-white px-4 text-sm font-semibold text-black transition hover:bg-white/90"
              href="#pricing"
            >
              Start distributing
            </a>
            </div>
          </div>
        </header>

        {/* Hero */}
        <main className="mx-auto grid w-full max-w-[1180px] items-center gap-10 px-6 pb-12 pt-10 sm:px-8 sm:pb-16 lg:grid-cols-2 lg:gap-14 lg:pt-12">
          {/* Left copy */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Distribution + TikTok/UGC + YouTube Content ID
            </div>

            <h1 className="mt-5 text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
              Get Heard, Get paid,{" "}
              <span
                className="font-accent whitespace-nowrap font-semibold italic text-[#FFD600] [text-shadow:0_12px_30px_rgba(0,0,0,0.60)]"
                style={{ letterSpacing: "0.005em" }}
              >
                <span className="relative -top-[0.03em] inline-block text-[1.06em] leading-none">
                  Get Artivated.
                </span>
              </span>
            </h1>

            <p className="mt-5 max-w-[46ch] text-pretty text-base leading-7 text-white/72 sm:text-lg">
              Launch worldwide in minutes. Keep control of your masters, track performance, and unlock new revenue streams—all from your domain.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#pricing"
                className="inline-flex h-12 items-center justify-center rounded-2xl bg-[#FFD600] px-6 text-sm font-semibold text-black transition hover:bg-[#ffe04d]"
              >
                Create your first release
              </a>
              <a
                href="#how"
                className="inline-flex h-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                View plans
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <div>
                <div className="text-sm font-semibold">All major DSPs</div>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-white/70">
                  <SpotifyLogo className="h-5 w-auto" title="Spotify" />
                  <AppleMusicLogo className="h-5 w-auto" title="Apple Music" />
                  <YouTubeMusicLogo className="h-5 w-auto" title="YouTube Music" />
                  <BoomplayLogo className="h-5 w-auto" title="Boomplay" />
                  <AudiomackLogo className="h-5 w-auto" title="Audiomack" />
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold">Fast delivery</div>
                <div className="mt-1 text-xs text-white/65">Status tracking + fixes</div>
              </div>
              <div>
                <div className="text-sm font-semibold">Split payments</div>
                <div className="mt-1 text-xs text-white/65">Invite collaborators</div>
              </div>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:max-w-none">
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              {/* Mock player header */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-white/85">Release status</div>
                  <div className="mt-0.5 text-xs text-white/55">Last updated 2 minutes ago</div>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-black/25 px-3 py-1 text-xs font-semibold text-white/70 ring-1 ring-white/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                  In review
                </div>
              </div>

              <div className="mt-4 grid grid-cols-[84px_1fr] gap-4">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(255,214,0,0.85),transparent_55%),radial-gradient(circle_at_70%_80%,rgba(124,58,237,0.75),transparent_55%),linear-gradient(135deg,rgba(34,211,238,0.35),rgba(0,0,0,0))] ring-1 ring-white/10">
                  <div className="absolute inset-0 opacity-70 [background-image:radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.18),transparent_40%),radial-gradient(circle_at_70%_75%,rgba(255,255,255,0.10),transparent_45%)]" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-base font-semibold">Midnight Lagos</div>
                  <div className="mt-0.5 truncate text-sm text-white/65">Ayo K. • Single</div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/60">
                    <span className="rounded-full border border-white/10 bg-black/25 px-2 py-0.5">
                      Release: Dec 22
                    </span>
                    <span className="rounded-full border border-white/10 bg-black/25 px-2 py-0.5">
                      Stores: 12 selected
                    </span>
                    <span className="rounded-full border border-white/10 bg-black/25 px-2 py-0.5">
                      ISRC: auto-assigned
                    </span>
                  </div>
                </div>
              </div>

              {/* Timeline (more natural than “AI stats”) */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-xs font-semibold text-white/70">What’s happening</div>
                <ul className="mt-3 space-y-2 text-sm">
                  <li className="flex items-start gap-2 text-white/75">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-300/20">
                      ✓
                    </span>
                    <div>
                      <div className="font-medium text-white/85">Audio + artwork received</div>
                      <div className="text-xs text-white/50">WAV verified • cover meets store specs</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-2 text-white/75">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-300/15 text-amber-100 ring-1 ring-amber-200/25">
                      …
                    </span>
                    <div>
                      <div className="font-medium text-white/85">Store review in progress</div>
                      <div className="text-xs text-white/50">Usually 1–3 days depending on store</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-2 text-white/75">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-white/60 ring-1 ring-white/10">
                      3
                    </span>
                    <div>
                      <div className="font-medium text-white/85">Go live on release date</div>
                      <div className="text-xs text-white/50">We’ll notify you when each store confirms</div>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Small store row */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {["Spotify", "Apple Music", "YouTube Music", "Boomplay"].map((name) => (
                    <span
                      key={name}
                      className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[11px] font-semibold text-white/70"
                    >
                      {name}
                    </span>
                  ))}
                  <span className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[11px] font-semibold text-white/60">
                    +8 more
                  </span>
                </div>
                <a
                  href="#"
                  className="text-xs font-semibold text-white/70 underline-offset-4 hover:text-white hover:underline"
                >
                  View full status
                </a>
              </div>
            </div>

            {/* Floating badge */}
            <div className="pointer-events-none absolute -bottom-6 -left-6 hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur lg:block">
              <div className="text-xs font-semibold text-white/60">Artist-first</div>
              <div className="mt-1 text-sm font-semibold">You own the masters.</div>
              <div className="mt-1 text-xs text-white/55">We help you deliver + monetize.</div>
            </div>
          </div>
        </main>

        {/* Sections */}
        <Section
          id="features"
          eyebrow="Built for independent artists"
          title="Everything you need to distribute and monetize—without the bloat."
          subtitle="A clean workflow, fast approvals, and tools that make the business side feel simple."
        >
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <div className="text-sm font-semibold">Store delivery</div>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Push releases to major platforms with one submission. Keep edits tidy with versioned updates.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Pill>Metadata validation</Pill>
                <Pill>Fast resubmits</Pill>
              </div>
            </Card>
            <Card>
              <div className="text-sm font-semibold">Content ID + UGC</div>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Monetize short-form and user-generated uses with clear eligibility rules and transparent status.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Pill>Opt-in</Pill>
                <Pill>Dispute-ready</Pill>
              </div>
            </Card>
            <Card>
              <div className="text-sm font-semibold">Splits & payouts</div>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Invite collaborators, set percentages, and keep the paper trail clean from day one.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Pill>Split invites</Pill>
                <Pill>Statements</Pill>
              </div>
            </Card>
          </div>
        </Section>

        <Section
          id="how"
          eyebrow="A workflow you can trust"
          title="From upload to live—three steps, zero drama."
          subtitle="We focus on the parts that matter: clean metadata, store-ready assets, and clear status at every step."
        >
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="relative">
              <div className="text-xs font-semibold text-white/55">Step 01</div>
              <div className="mt-2 text-lg font-semibold">Create release</div>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Upload audio + artwork, then fill credits once. We’ll validate before submission.
              </p>
            </Card>
            <Card className="relative">
              <div className="text-xs font-semibold text-white/55">Step 02</div>
              <div className="mt-2 text-lg font-semibold">Choose stores</div>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Pick platforms, territories, and release dates. ISRC can be yours or auto-assigned.
              </p>
            </Card>
            <Card className="relative">
              <div className="text-xs font-semibold text-white/55">Step 03</div>
              <div className="mt-2 text-lg font-semibold">Track status</div>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Follow store review, fix issues fast, and go live with confidence.
              </p>
            </Card>
          </div>
        </Section>

        <Section
          id="monetization"
          eyebrow="Monetize beyond streams"
          title="Turn momentum into revenue."
          subtitle="Go from ‘uploaded’ to ‘earning’ with tools built for modern listening behavior—short-form, UGC, and discovery."
        >
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2">
                <Pill>YouTube Content ID</Pill>
                <Pill>TikTok / UGC</Pill>
                <Pill>Discovery-ready metadata</Pill>
              </div>
              <p className="mt-4 text-sm leading-6 text-white/70">
                We keep it simple: you opt in, we validate eligibility, and you can track what’s happening without guessing.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <Stat label="Eligibility" value="Clear" hint="No confusing rules" />
                <Stat label="Claims" value="Managed" hint="Built for disputes" />
                <Stat label="Reporting" value="Readable" hint="Statements that make sense" />
              </div>
            </Card>
            <Card>
              <div className="text-sm font-semibold">Premium support</div>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Get help that reads like a human wrote it: store issues, metadata fixes, and delivery questions.
              </p>
              <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/70">
                “Your release is good—just swap the cover to 3000×3000 and remove the featured artist from the title.”
              </div>
            </Card>
          </div>
        </Section>

        <Section
          id="pricing"
          eyebrow="Simple yearly subscription"
          title="One plan that scales with you."
          subtitle="Start clean. Upgrade later when you need label-level workflows."
        >
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <div className="text-lg font-semibold">Artist Plan</div>
                  <p className="mt-2 text-sm text-white/70">
                    Unlimited releases, major DSP delivery, status tracking, and basic splits.
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-semibold tracking-tight">$24</div>
                  <div className="text-xs text-white/55">per year</div>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Unlimited releases",
                  "Major DSP distribution",
                  "ISRC: bring yours or auto-assign",
                  "Basic splits",
                  "Status timeline + resubmits",
                  "Support",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm text-white/75">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-300/20">
                      ✓
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#"
                  className="inline-flex h-12 items-center justify-center rounded-2xl bg-[#FFD600] px-6 text-sm font-semibold text-black transition hover:bg-[#ffe04d]"
                >
                  Start yearly subscription
                </a>
                <a
                  href="#faq"
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
                >
                  Read FAQs
                </a>
              </div>
            </Card>
            <Card>
              <div className="text-sm font-semibold">Add-ons</div>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Turn on monetization when you’re ready—no clutter in the workflow.
              </p>
              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-sm font-semibold">YouTube Content ID</div>
                  <div className="mt-1 text-xs text-white/60">
                    Eligibility check + opt-in pipeline
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-sm font-semibold">TikTok / UGC</div>
                  <div className="mt-1 text-xs text-white/60">
                    Short-form delivery + monetization
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </Section>

        <Section
          id="faq"
          eyebrow="Answers, not confusion"
          title="FAQ"
          subtitle="Clear policies keep your releases moving and your revenue protected."
        >
          <div className="grid gap-4 lg:grid-cols-2">
            {[
              {
                q: "Can I upload without an ISRC?",
                a: "Yes. You can provide your own ISRC or we’ll auto-assign one per track version during submission.",
              },
              {
                q: "How long do stores take to review?",
                a: "It varies by platform. Most stores approve within 1–3 business days, but new artists or updates can take longer.",
              },
              {
                q: "What’s eligible for YouTube Content ID?",
                a: "Original or exclusive masters are best. Non-exclusive leases, unlicensed remixes, and sample-heavy tracks are commonly rejected.",
              },
              {
                q: "Can I edit a release after submission?",
                a: "Yes. We support updates for metadata and assets, with clear versioning so changes don’t create messy duplicates.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <div className="text-sm font-semibold">{item.q}</div>
                <p className="mt-2 text-sm leading-6 text-white/70">{item.a}</p>
              </div>
            ))}
          </div>
        </Section>

        <footer className="border-t border-white/10 py-10">
          <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-6 px-6 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-white/70">
              <span className="font-semibold text-white">Artivate Digital</span> ©{" "}
              {new Date().getFullYear()}
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-white/65">
              <a className="hover:text-white" href="#features">
                Features
              </a>
              <a className="hover:text-white" href="#how">
                How it works
              </a>
              <a className="hover:text-white" href="#pricing">
                Pricing
              </a>
              <a className="hover:text-white" href="#faq">
                FAQ
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
