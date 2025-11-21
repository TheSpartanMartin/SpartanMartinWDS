import React, {
  FC,
  FormEvent,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";
import logo from "./assets/spartan-logo.png";
import logoMark from "./assets/spartan-icon.png";

type ServiceTierId = "launch-lite" | "signature-site" | "studio-plus";

interface Service {
  id: ServiceTierId;
  name: string;
  tag?: string;
  priceLabel: string;
  bullets: readonly string[];
}

interface Step {
  id: number;
  title: string;
  body: string;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface Project {
  id: string;
  name: string;
  type: string;
  description: string;
  highlight?: boolean;
  url?: string;
}

interface ContactInfo {
  label: string;
  value: string;
  href?: string;
}

/* ------------------------
   Static content
------------------------- */

const SERVICES: readonly Service[] = [
  {
    id: "launch-lite",
    name: "Launch Lite",
    priceLabel: "Starting at $400",
    bullets: [
      "One-page scrolling website or up to 3 core sections",
      "Custom layout based on your brand or a fresh palette",
      "Mobile responsive and easy to navigate",
      "Perfect for new businesses getting online quickly",
    ],
  },
  {
    id: "signature-site",
    name: "Signature Site",
    tag: "Most Popular",
    priceLabel: "Starting at $850",
    bullets: [
      "Up to 5 pages (Home, About, Services, Portfolio, Contact, etc.)",
      "Custom design with brand-aligned colors & typography",
      "Copy guidance and content structure support",
      "Mobile responsive + basic SEO best practices",
    ],
  },
  {
    id: "studio-plus",
    name: "Studio Plus",
    priceLabel: "Starting at $1400",
    bullets: [
      "Everything in Signature Site",
      "Additional pages or sections as your site grows",
      "Blog / resource page layouts (front-end setup)",
      "Launch support + optional follow-up updates",
    ],
  },
];

const STEPS: readonly Step[] = [
  {
    id: 1,
    title: "Discover",
    body: "We talk about your business, audience, and goals—no tech jargon, just clarity around what your site needs to do.",
  },
  {
    id: 2,
    title: "Design & Build",
    body: "I turn your vision into a custom layout, then build it with clean, modern front-end code using React and Tailwind.",
  },
  {
    id: 3,
    title: "Launch & Support",
    body: "We launch on your domain, test everything, and I show you how to use it. Ongoing tweaks and support are available.",
  },
];

const PROJECTS: readonly Project[] = [
  {
    id: "last-look-events",
    name: "Last Look Events",
    type: "Service Business / Wedding Industry",
    description:
      "Warm, elegant one-page site with dark mode, built for a boutique post-wedding cleanup & décor care service in Georgia.",
    highlight: true,
    url: "https://lastlookevents.com",
  },
  {
    id: "hooch-handyman",
    name: "Hooch Handyman",
    type: "Local Service Website",
    description:
      "A modern, trustworthy single-page layout for a handyman service, focused on clarity, services, and easy contact.",
    url: "https://hoochhandymansite.netlify.app/",
  },
  {
    id: "creative-portfolio",
    name: "Creator Portfolio Concept",
    type: "Portfolio",
    description:
      "A simple, scroll-friendly framework for photographers, artists, and creators to showcase their work and inquiries.",
  },
];

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "timeline",
    question: "How long does a website project take?",
    answer:
      "Most projects take 1–3 weeks depending on scope and how quickly content and feedback are provided. Quick-turn landing pages can be even faster.",
  },
  {
    id: "tech",
    question: "Do I need to know any code?",
    answer:
      "Nope. I handle the design and development. You’ll review previews, give feedback, and approve the final launch.",
  },
  {
    id: "platforms",
    question: "What platforms and tools do you use?",
    answer:
      "I design and build with React and Tailwind, host on platforms like Netlify or Vercel, and connect everything to your custom domain.",
  },
  {
    id: "existing-site",
    question: "Can you improve my existing site instead of starting over?",
    answer:
      "Sometimes. It depends on how your current site was built. Share your link and goals, and I’ll recommend the best path.",
  },
  {
    id: "budget",
    question: "What if I’m not sure which package fits my budget?",
    answer:
      "Totally fine. We’ll talk through your goals first, then I’ll suggest a package or custom scope that makes sense.",
  },
];

const CONTACT_INFO: readonly ContactInfo[] = [
  {
    label: "Email",
    value: "hello@spartanmartin.studio",
    href: "mailto:hello@spartanmartin.studio",
  },
  {
    label: "Location",
    value: "Working remotely with clients everywhere (based in Georgia, USA)",
  },
  {
    label: "Typical response time",
    value: "Within 1–2 business days",
  },
];

/* ------------------------
   Scroll reveal hook + wrapper
------------------------- */

const useReveal = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return { ref, visible };
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

const Reveal: FC<RevealProps> = ({ children, className = "", delayMs = 0 }) => {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={[
        "reveal transition-all duration-700 ease-out",
        visible ? "reveal-visible" : "",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
};

/* ------------------------
   Section divider
------------------------- */

const SectionDivider: FC = () => (
  <div className="section-divider">
    <div className="section-divider-line" />
    <div className="section-divider-icon rounded-full border border-yellow-500/70">
      <img
        src={logoMark}
        alt="Spartan Martin divider"
        className="h-5 w-5 object-contain"
      />
    </div>
  </div>
);

/* ------------------------
   App
------------------------- */

const App: FC = () => {
  const [loaded, setLoaded] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    alert(
      "Demo only — connect this form to your email service, backend, or a form tool when you're ready."
    );
  };

  useEffect(() => {
    const id = window.setTimeout(() => setLoaded(true), 50);
    return () => window.clearTimeout(id);
  }, []);

  return (
    // Force dark mode ON always
    <div className="dark">
      <div
        id="top"
        className={[
          "min-h-screen bg-slate-50 text-slate-900 dark:bg-[#020617] dark:text-slate-100",
          "transition-opacity duration-700 ease-out",
          loaded ? "opacity-100" : "opacity-0",
        ].join(" ")}
      >
        {/* HEADER */}
        <header className="sticky top-0 z-20 border-b border-slate-900/60 bg-black/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl flex-col items-start gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="logo-glow flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-yellow-500/40 bg-black shadow-sm">
                <img
                  src={logoMark}
                  alt="Spartan Martin icon"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <div className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-400">
                  Spartan Martin
                </div>
                <div className="text-base font-semibold text-white">
                  Web Design Studio
                </div>
              </div>
            </div>

            {/* Nav */}
            <nav className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-200 md:text-sm">
              <a href="#about" className="hover:text-yellow-400">
                About
              </a>
              <a href="#services" className="hover:text-yellow-400">
                Services
              </a>
              <a href="#process" className="hover:text-yellow-400">
                Process
              </a>
              <a href="#portfolio" className="hover:text-yellow-400">
                Work
              </a>
              <a href="#faq" className="hover:text-yellow-400">
                FAQ
              </a>
              <a href="#contact" className="hover:text-yellow-400">
                Contact
              </a>
            </nav>

            {/* CTA */}
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-yellow-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-black shadow-[0_0_18px_rgba(250,204,21,0.35)] hover:bg-yellow-400 hover:shadow-[0_0_30px_rgba(250,204,21,0.6)] transition-shadow transition-colors"
              >
                Start a project
              </a>
            </div>
          </div>
        </header>

        <main>
          {/* HERO */}
          <section className="animated-hero relative overflow-hidden px-4 py-12 text-slate-100 md:py-16">
            {/* watermark + glow accents */}
            <div className="pointer-events-none absolute -right-24 -top-24 hidden opacity-[0.04] md:block">
              <img
                src={logoMark}
                alt=""
                className="h-56 w-56 object-contain"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent" />

            <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1.2fr_minmax(0,1fr)] md:items-center">
              <Reveal delayMs={50}>
                <div>
                  <div className="mb-4 inline-flex items-center rounded-full bg-yellow-500/15 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-yellow-300">
                    Custom web design for real-world businesses
                  </div>
                  <h1 className="text-3xl font-semibold leading-tight text-slate-50 sm:text-4xl">
                    Websites that make small businesses look big.
                  </h1>
                  <p className="mt-4 max-w-xl text-sm text-slate-200 sm:text-base">
                    Spartan Martin Web Design Studio builds clean, modern sites
                    for service providers, creatives, and local businesses who
                    want to look sharp online without fighting page builders or
                    generic templates.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center rounded-full bg-yellow-500 px-5 py-2.5 text-sm font-semibold text-black shadow-[0_0_22px_rgba(250,204,21,0.4)] hover:bg-yellow-400 hover:shadow-[0_0_36px_rgba(250,204,21,0.7)] transition-all"
                    >
                      Get a project quote
                    </a>
                    <a
                      href="#portfolio"
                      className="inline-flex items-center justify-center rounded-full border border-yellow-500 px-5 py-2.5 text-sm font-semibold text-yellow-300 hover:bg-yellow-500 hover:text-black hover:shadow-[0_0_28px_rgba(250,204,21,0.6)] transition-all"
                    >
                      View recent work
                    </a>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium text-slate-300 sm:text-[0.8rem]">
                    <span>⚡ Built with React & Tailwind</span>
                    <span>✨ Brand-aligned design & layout</span>
                    <span>📱 Always mobile ready</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delayMs={200}>
                {/* Logo card */}
                <aside className="group rounded-xl border border-yellow-500/40 bg-black/70 p-5 text-sm text-slate-200 shadow-[0_18px_60px_rgba(15,23,42,0.8)] backdrop-blur">
                  <div className="mb-4 flex items-center justify-center rounded-lg bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 p-4">
                    <img
                      src={logo}
                      alt="Spartan Martin Web Design Studio logo"
                      className="logo-glow max-h-20 w-auto object-contain"
                    />
                  </div>
                  <p>
                    You bring the story and goals. I bring the structure, visual
                    hierarchy, and code to make your website feel intentional,
                    fast, and on brand.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="mt-[3px] text-yellow-400">◆</span>
                      <span>One-page and multi-page websites</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-[3px] text-yellow-400">◆</span>
                      <span>Service-based and creative businesses</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-[3px] text-yellow-400">◆</span>
                      <span>Launch support and light tech help included</span>
                    </li>
                  </ul>
                </aside>
              </Reveal>
            </div>
          </section>

          <SectionDivider />

          {/* ABOUT */}
          <section id="about" className="relative px-4 py-12 md:py-16">
            {/* watermark */}
            <div className="pointer-events-none absolute -left-24 top-10 hidden opacity-[0.03] md:block">
              <img
                src={logoMark}
                alt=""
                className="h-52 w-52 object-contain"
              />
            </div>

            <div className="mx-auto max-w-5xl relative">
              <Reveal delayMs={50}>
                <header className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-500/80">
                    About the studio
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-50 sm:text-3xl">
                    A one-person studio with a big-brand mindset.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
                    Spartan Martin Web Design Studio exists to help small
                    businesses look sharp online—without DIY chaos, template
                    overload, or confusing tools.
                  </p>
                </header>
              </Reveal>

              <div className="grid gap-8 md:grid-cols-[1.2fr_minmax(0,1fr)] md:items-start">
                <Reveal delayMs={100}>
                  <div>
                    <p className="text-sm text-slate-300 sm:text-base">
                      You don’t need to become a designer or developer to have
                      a site you’re proud to send people to. My job is to
                      listen to your goals, pull out the important details, and
                      turn that into a website that feels like you—and actually
                      helps your business.
                    </p>
                    <ul className="mt-5 grid gap-3 text-sm text-slate-100 sm:grid-cols-2">
                      {[
                        "Web design & front-end development",
                        "Brand-informed layouts & typography",
                        "Service-based & creative businesses",
                        "One-page and multi-page builds",
                        "Launch & domain connection help",
                        "Optional ongoing tweaks & updates",
                      ].map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-slate-700 bg-slate-900 px-3 py-2"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delayMs={180}>
                  <div className="rounded-xl border border-yellow-500/40 bg-black p-5 text-sm text-slate-100 shadow-[0_16px_40px_rgba(15,23,42,0.9)]">
                    <strong className="block text-yellow-300">
                      Studio promise:
                    </strong>
                    <span className="mt-2 block text-slate-200">
                      Clear communication, straightforward pricing, and a site
                      that feels like a real upgrade from wherever you’re
                      starting today.
                    </span>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <SectionDivider />

          {/* SERVICES */}
          <section
            id="services"
            className="relative bg-black px-4 py-12 text-slate-100 md:py-16"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(250,204,21,0.09),transparent_55%)]" />
            <div className="relative mx-auto max-w-5xl">
              <Reveal delayMs={50}>
                <header className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-400">
                    Services & packages
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">
                    Choose the build that fits your business.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
                    Whether you’re just getting online or ready to level up an
                    existing site, there’s a package that fits your goals—and we
                    can always customize.
                  </p>
                </header>
              </Reveal>

              <div className="grid gap-6 md:grid-cols-3">
                {SERVICES.map((service, idx) => (
                  <Reveal key={service.id} delayMs={80 + idx * 80}>
                    <article className="relative flex flex-col rounded-xl border border-yellow-500/30 bg-[#020617] p-5 text-sm text-slate-100 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(250,204,21,0.25)]">
                      {service.tag && (
                        <span className="absolute right-4 top-3 rounded-full bg-yellow-500/20 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-yellow-200">
                          {service.tag}
                        </span>
                      )}
                      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
                        Package
                      </div>
                      <div className="mt-1 font-semibold text-slate-50">
                        {service.name}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-yellow-200">
                        {service.priceLabel}
                      </div>
                      <ul className="mt-3 space-y-1.5 text-sm text-slate-200">
                        {service.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal delayMs={320}>
                <p className="mt-6 text-xs text-slate-400 sm:text-sm">
                  <strong>Add-ons:</strong> extra pages, landing pages for
                  specific offers, light animations, blog templates, and more.
                  If you’re not sure what you need, we’ll decide together.
                </p>
              </Reveal>
            </div>
          </section>

          <SectionDivider />

          {/* PROCESS */}
          <section id="process" className="px-4 py-12 md:py-16">
            <div className="mx-auto max-w-5xl">
              <Reveal delayMs={50}>
                <header className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-500/80">
                    Process
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-50 sm:text-3xl">
                    A clear path from idea to launch.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
                    No endless revisions, no confusing PM tools. Just a guided,
                    collaborative build with regular check-ins.
                  </p>
                </header>
              </Reveal>

              <div className="grid gap-5 md:grid-cols-3">
                {STEPS.map((step, idx) => (
                  <Reveal key={step.id} delayMs={80 + idx * 80}>
                    <div className="relative rounded-xl border border-slate-700 bg-slate-900 p-5 text-sm text-slate-300 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(15,23,42,0.9)]">
                      <div className="absolute left-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-yellow-500 text-xs font-bold text-black">
                        {step.id}
                      </div>
                      <div className="ml-10 font-semibold text-slate-50">
                        {step.title}
                      </div>
                      <p className="ml-10 mt-2">{step.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delayMs={320}>
                <p className="mt-6 rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 text-xs text-slate-100 sm:text-sm">
                  Need to move quickly for a launch or promotion? Mention your
                  ideal timeline—I’ll let you know what’s realistic and how we
                  can prioritize.
                </p>
              </Reveal>
            </div>
          </section>

          <SectionDivider />

          {/* PORTFOLIO */}
          <section
            id="portfolio"
            className="bg-slate-900 px-4 py-12 md:py-16"
          >
            <div className="mx-auto max-w-5xl">
              <Reveal delayMs={50}>
                <header className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-500/80">
                    Portfolio
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-50 sm:text-3xl">
                    Recent work & live concepts.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
                    Here’s a snapshot of the styles and structures Spartan
                    Martin can create. Your site will be tailored to your brand,
                    not a copy of someone else’s.
                  </p>
                </header>
              </Reveal>

              <div className="grid gap-6 md:grid-cols-3">
                {PROJECTS.map((project, idx) => (
                  <Reveal key={project.id} delayMs={80 + idx * 80}>
                    <article
                      className={[
                        "flex flex-col rounded-xl border bg-slate-950 p-5 text-sm text-slate-200 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,23,42,0.9)]",
                        project.highlight
                          ? "border-yellow-400"
                          : "border-slate-700",
                      ].join(" ")}
                    >
                      {project.highlight && (
                        <span className="mb-2 inline-flex items-center rounded-full bg-yellow-500/15 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-yellow-200">
                          Featured
                        </span>
                      )}
                      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                        {project.type}
                      </div>
                      <div className="mt-1 font-semibold text-slate-50">
                        {project.name}
                      </div>
                      <p className="mt-2 text-sm text-slate-300">
  {project.description}
</p>

{project.url ? (
  <a
    href={project.url}
    target="_blank"
    rel="noreferrer"
    className="mt-3 inline-flex items-center text-xs font-semibold text-yellow-300 hover:text-yellow-200 hover:underline"
  >
    View live site ↗
  </a>
) : (
  <div className="mt-3 text-xs text-slate-500">
    Live link coming soon.
  </div>
)}


                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <SectionDivider />

          {/* FAQ */}
          <section
            id="faq"
            className="bg-[#020617] px-4 py-12 md:py-16"
          >
            <div className="mx-auto max-w-5xl">
              <Reveal delayMs={50}>
                <header className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-500/80">
                    FAQ
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-50 sm:text-3xl">
                    Questions you might be asking.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
                    If you don’t see your question here, just include it in your
                    project inquiry and I’ll send a clear answer.
                  </p>
                </header>
              </Reveal>

              <div className="space-y-3">
                {FAQ_ITEMS.map((item, idx) => (
                  <Reveal key={item.id} delayMs={80 + idx * 70}>
                    <details className="group rounded-lg border border-slate-700 bg-slate-900 p-4 text-sm text-slate-200 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(15,23,42,0.8)]">
                      <summary className="cursor-pointer list-none font-semibold text-slate-50">
                        {item.question}
                      </summary>
                      <p className="mt-2 text-sm text-slate-300">
                        {item.answer}
                      </p>
                    </details>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <SectionDivider />

          {/* CONTACT */}
          <section
            id="contact"
            className="bg-black px-4 py-12 text-slate-50 md:py-16"
          >
            <div className="mx-auto max-w-5xl">
              <Reveal delayMs={50}>
                <header className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-400">
                    Contact
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">
                    Tell me about your project.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm text-slate-200 sm:text-base">
                    Share a few details about your business and what you’re
                    looking for. I’ll follow up with next steps, a timeline, and
                    a quote range.
                  </p>
                </header>
              </Reveal>

              <div className="grid gap-8 md:grid-cols-[1.1fr_minmax(0,1fr)]">
                {/* Contact info */}
                <Reveal delayMs={90}>
                  <div className="rounded-xl border border-yellow-500/40 bg-[#020617] p-5 text-sm text-slate-50 shadow-md">
                    {CONTACT_INFO.map((info) => (
                      <div key={info.label} className="mb-3 last:mb-4">
                        <div className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-yellow-300">
                          {info.label}
                        </div>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-sm font-medium text-yellow-100 underline-offset-2 hover:underline"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div>{info.value}</div>
                        )}
                      </div>
                    ))}

                    <p className="mb-4 text-sm text-slate-200">
                      Prefer email? Click below to open a pre-filled message you
                      can tweak and send.
                    </p>

                    <a
                      className="inline-flex items-center justify-center rounded-full bg-yellow-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-black shadow-[0_0_22px_rgba(250,204,21,0.4)] hover:bg-yellow-400 hover:shadow-[0_0_36px_rgba(250,204,21,0.7)] transition-all"
                      href="mailto:hello@spartanmartin.studio?subject=Spartan%20Martin%20Web%20Design%20Project%20Inquiry&body=Hi%20Spartan%20Martin%2C%0D%0A%0D%0AI%E2%80%99m%20interested%20in%20a%20new%20website.%20Here%20are%20some%20details%3A%0D%0A%0D%0A-%20Name%3A%0D%0A-%20Business%20name%3A%0D%0A-%20Current%20website%20(if%20any)%3A%0D%0A-%20What%20you%20do%3A%0D%0A-%20What%20you%E2%80%99re%20looking%20for%20(new%20site%2C%20refresh%2C%20landing%20page%2C%20etc.)%3A%0D%0A-%20Ideal%20timeline%3A%0D%0A-%20Budget%20range%3A%0D%0A-%20Anything%20else%20you%E2%80%99d%20like%20to%20share%3A%0D%0A%0D%0AThanks%21"
                    >
                      Email about a project
                    </a>
                  </div>
                </Reveal>

                {/* Form */}
                <Reveal delayMs={140}>
                  <form
                    className="rounded-xl border border-yellow-500/40 bg-[#020617] p-5 text-sm text-slate-50 shadow-md"
                    onSubmit={handleSubmit}
                  >
                    <FormField id="name" label="Your name">
                      <input
                        id="name"
                        type="text"
                        placeholder="First & last name"
                        className="w-full rounded-md border border-yellow-500/30 bg-black px-3 py-2 text-sm text-slate-50 shadow-sm focus:border-yellow-300 focus:outline-none focus:ring-1 focus:ring-yellow-300"
                      />
                    </FormField>

                    <FormField id="email" label="Email">
                      <input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        className="w-full rounded-md border border-yellow-500/30 bg-black px-3 py-2 text-sm text-slate-50 shadow-sm focus:border-yellow-300 focus:outline-none focus:ring-1 focus:ring-yellow-300"
                      />
                    </FormField>

                    <FormField id="business" label="Business name">
                      <input
                        id="business"
                        type="text"
                        placeholder="Your business or project name"
                        className="w-full rounded-md border border-yellow-500/30 bg-black px-3 py-2 text-sm text-slate-50 shadow-sm focus:border-yellow-300 focus:outline-none focus:ring-1 focus:ring-yellow-300"
                      />
                    </FormField>

                    <FormField
                      id="website"
                      label="Current website (optional)"
                    >
                      <input
                        id="website"
                        type="text"
                        placeholder="https://your-site.com"
                        className="w-full rounded-md border border-yellow-500/30 bg-black px-3 py-2 text-sm text-slate-50 shadow-sm focus:border-yellow-300 focus:outline-none focus:ring-1 focus:ring-yellow-300"
                      />
                    </FormField>

                    <FormField id="budget" label="Budget range">
                      <input
                        id="budget"
                        type="text"
                        placeholder="e.g., $400–$800"
                        className="w-full rounded-md border border-yellow-500/30 bg-black px-3 py-2 text-sm text-slate-50 shadow-sm focus:border-yellow-300 focus:outline-none focus:ring-1 focus:ring-yellow-300"
                      />
                    </FormField>

                    <FormField id="goals" label="Project details & goals">
                      <textarea
                        id="goals"
                        placeholder="Tell me what you're hoping this website will do for your business."
                        className="w-full min-h-[120px] rounded-md border border-yellow-500/30 bg-black px-3 py-2 text-sm text-slate-50 shadow-sm focus:border-yellow-300 focus:outline-none focus:ring-1 focus:ring-yellow-300"
                      />
                    </FormField>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-full bg-yellow-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-black shadow-[0_0_22px_rgba(250,204,21,0.4)] hover:bg-yellow-400 hover:shadow-[0_0_36px_rgba(250,204,21,0.7)] transition-all"
                    >
                      Submit (demo)
                    </button>
                    <p className="mt-2 text-[0.7rem] text-slate-300">
                      This sample form doesn’t send anywhere yet—hook it up to
                      your backend, email service, or a form tool like
                      Formspree when you’re ready.
                    </p>
                  </form>
                </Reveal>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="bg-black px-4 py-5 text-xs text-slate-400">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
            <div>
              © {new Date().getFullYear()} Spartan Martin Web Design Studio. All
              rights reserved.
            </div>
            <div className="flex items-center gap-3">
              <img
                src={logoMark}
                alt="Spartan Martin helmet"
                className="logo-glow h-5 w-5 object-contain"
              />
              <div className="space-x-4">
                <a href="#top" className="hover:text-slate-200">
                  Back to top
                </a>
                <a href="#contact" className="hover:text-slate-200">
                  Start a project
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

/* ------------------------
   Shared small components
------------------------- */

interface FormFieldProps {
  id: string;
  label: string;
  children: React.ReactNode;
}

const FormField: FC<FormFieldProps> = ({ id, label, children }) => (
  <div className="mb-3">
    <label
      htmlFor={id}
      className="mb-1 block text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-yellow-300"
    >
      {label}
    </label>
    {children}
  </div>
);

export default App;
