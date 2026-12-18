import Image from "next/image";
import { ApplicationForm } from "./application-form";
import { formatPhone, site, waLink } from "@/lib/site";

const freedoms = [
  {
    title: "Health Freedom",
    body: "Take charge of your wellbeing with quality health and beauty products, and help your family and community live healthier lives.",
    icon: (
      <path d="M12 21s-7-4.35-9.5-8.5C.5 9 2.5 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3 4 0 6 4 4 7.5C19 16.65 12 21 12 21z" />
    ),
  },
  {
    title: "Financial Freedom",
    body: "Build an additional stream of income by sharing products you believe in and growing a team of like-minded people.",
    icon: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  },
  {
    title: "Time Freedom",
    body: "Work on your own schedule. Grow your business around your life — not the other way round.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
];

const concepts = [
  {
    n: "01",
    title: "Design Your Own Economy",
    body: "As Global Economy Designers, we design our own economy and work toward the financial level we want to achieve.",
  },
  {
    n: "02",
    title: "Ejowa Health & Beauty Solution",
    body: "We carefully choose quality organic and herbal products to support your health and wellness.",
  },
  {
    n: "03",
    title: "Partner for Residual Income",
    body: "Alongside the first two concepts, you can partner with us to build a residual income opportunity.",
  },
];

const steps = [
  {
    n: "01",
    title: "Register",
    body: "Fill the application form and get connected with a mentor on our team.",
  },
  {
    n: "02",
    title: "Get trained",
    body: "Learn the products, the business model and proven strategies through our training sessions.",
  },
  {
    n: "03",
    title: "Use & share",
    body: "Experience the products yourself and share them with people who need them.",
  },
  {
    n: "04",
    title: "Build & grow",
    body: "Help others join, support your team, and grow together.",
  },
];

const benefits = [
  "Mentorship from experienced leaders",
  "Regular training and coaching sessions",
  "Quality health & beauty products",
  "A supportive community of achievers",
  "Flexible, part-time or full-time",
  "Start from wherever you are",
];

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      {children}
    </svg>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-black/5 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-3 sm:px-6 sm:py-4">
          <a href="#" className="flex items-center gap-2 sm:gap-2.5">
            <Image
              src="/brand/global-economy-designers.png"
              alt="Global Economy Designers"
              width={768}
              height={768}
              className="h-10 w-10 object-contain sm:h-12 sm:w-12"
            />
            <span className="leading-tight">
              <span className="block text-[11px] font-extrabold tracking-tight sm:text-sm">
                GLOBAL ECONOMY DESIGNERS
              </span>
              <span className="block text-[9px] text-muted sm:text-[11px]">
                {site.brand}
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
            <a href="#opportunity" className="hover:text-ink">
              Opportunity
            </a>
            <a href="#how" className="hover:text-ink">
              How it works
            </a>
            <a href="#apply" className="hover:text-ink">
              Apply
            </a>
          </nav>
          <a
            href="#apply"
            className="shrink-0 whitespace-nowrap rounded-full bg-brand px-3 py-2 text-[11px] font-semibold text-white hover:bg-brand-dark sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Join now
          </a>
        </div>
      </header>

      <main>
        {/* 1. Introduction */}
        <section className="relative overflow-hidden">
          <div
            className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand-soft"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 md:pt-28">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-1.5 text-xs font-semibold text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />{" "}
              {site.poweredBy}
            </p>
            <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
              Accelerate to{" "}
              <span className="relative whitespace-nowrap text-brand">
                Success
                <span
                  className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-gold/70 -z-10"
                  aria-hidden
                />
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Welcome to{" "}
              <strong className="text-ink">Global Economy Designers</strong> — a
              community of people building better lives through health, wealth
              and the freedom to live on their own terms.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#apply"
                className="rounded-full bg-brand px-7 py-3.5 font-semibold text-white hover:bg-brand-dark"
              >
                Apply to join
              </a>
              <a
                href="#opportunity"
                className="rounded-full border border-black/10 bg-white px-7 py-3.5 font-semibold hover:border-black/25"
              >
                See the opportunity
              </a>
            </div>

            {/* <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 sm:grid-cols-3">
              {freedoms.map((f) => (
                <div key={f.title} className="bg-white p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted">
                    Freedom
                  </p>
                  <p className="mt-1 text-xl font-bold">
                    {f.title.replace(" Freedom", "")}
                  </p>
                </div>
              ))}
            </div> */}
          </div>
        </section>

        {/* 2. Opportunity presentation */}
        <section
          id="opportunity"
          className="scroll-mt-20 border-t border-black/5 bg-white py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <SectionLabel>Our Concepts</SectionLabel>
            <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight md:text-5xl">
              Three concepts. One opportunity.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              We design our financial future, choose products for health and
              wellness, and offer the opportunity to partner with us.
            </p>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {concepts.map((concept) => (
                <div
                  key={concept.n}
                  className="rounded-2xl border border-black/5 bg-[#fbfcfb] p-8"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand text-sm font-bold text-white">
                    {concept.n}
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{concept.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">
                    {concept.body}
                  </p>
                </div>
              ))}
            </div>

            {/* How it works */}
            <div id="how" className="scroll-mt-24 pt-24">
              <SectionLabel>How it works</SectionLabel>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                Four simple steps
              </h2>
              <ol className="mt-12 grid gap-10 md:grid-cols-4">
                {steps.map((s) => (
                  <li key={s.n} className="border-t-2 border-brand pt-5">
                    <span className="text-sm font-bold text-accent">{s.n}</span>
                    <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {s.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* What you get */}
            <div className="mt-24 grid gap-12 rounded-3xl bg-brand-soft p-8 md:grid-cols-2 md:p-14">
              <div>
                <SectionLabel>What you get</SectionLabel>
                <h2 className="text-3xl font-extrabold tracking-tight">
                  You won&apos;t be doing this alone.
                </h2>
                <p className="mt-4 text-muted">
                  Every new member is supported by mentors who have walked the
                  path. We teach, guide and celebrate wins together.
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm font-medium"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. Closing / call to action */}
        <section className="bg-brand-dark py-24 text-white">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Your time is now
            </p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Don&apos;t just count your years —
              <br className="hidden md:block" />
              <span className="text-gold"> make your years count.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/75">
              YOUR HEALTH IS YOUR GREATEST WEALTH, WHILE YOUR HEALTH AND
              WELLNESS ARE OUR PRIORITY!
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="#apply"
                className="rounded-full bg-gold px-8 py-4 font-bold text-ink hover:brightness-95"
              >
                Start your application
              </a>
              <a
                href={waLink(
                  site.whatsapp[0],
                  `Hello, I'd like to learn more about ${site.name}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-8 py-4 font-semibold hover:bg-white/10"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* 4. Application form */}
        <section id="apply" className="scroll-mt-16 py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1fr_1.4fr]">
            <div>
              <SectionLabel>Application Form</SectionLabel>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                Join Global Economy Designers
              </h2>
              <p className="mt-4 text-muted">
                Tell us a little about yourself. A member of our team will reach
                out to welcome you and walk you through the next steps.
              </p>
              <div className="mt-8 space-y-3 text-sm">
                <p className="font-semibold">Prefer to talk first?</p>
                {site.whatsapp.map((n) => (
                  <a
                    key={n}
                    href={waLink(n)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-brand hover:underline"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#25D366]" />{" "}
                    WhatsApp {formatPhone(n)}
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm md:p-10">
              <ApplicationForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-muted">
          <div className="flex flex-col justify-between gap-4 md:flex-row">
            <p>
              © 2026 {site.name} · {site.brand}
            </p>
            <p>{site.poweredBy}</p>
          </div>
          <p className="mt-6 max-w-3xl text-xs leading-relaxed">
            Results vary from person to person. Earnings depend on individual
            effort, skill and time invested; no level of income is guaranteed.
            Products are not intended to diagnose, treat, cure or prevent any
            disease.
          </p>
        </div>
      </footer>
    </>
  );
}
