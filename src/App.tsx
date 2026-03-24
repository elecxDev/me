import { useEffect, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
} from "lucide-react";
import Lenis from "lenis";
import { motion, useScroll, useSpring } from "motion/react";

import { Button } from "@/components/ui/button";

const navItems = [
  { label: "home", href: "#home" },
  { label: "about", href: "#about" },
  { label: "work", href: "#what-i-work-on" },
  { label: "experience", href: "#experience" },
  { label: "projects", href: "#projects" },
  { label: "skills", href: "#skills" },
  { label: "how i work", href: "#how-i-work" },
  { label: "current", href: "#current" },
  { label: "contact", href: "#contact" },
];

const whatIWorkOn = [
  "real time systems",
  "browser extensions",
  "backend flows and event pipelines",
  "oauth and auth flows",
  "systems that depend on external services",
  "debugging timing issues",
];

const skills = [
  "javascript",
  "python",
  "java",
  "c#",
  "sql",
  "react",
  "next.js",
  "angular",
  "node",
  "express",
  "supabase",
  "mongodb",
  "oracle sql",
  "aws ec2 and lambda",
  "rest apis and webhooks",
  "chrome extensions and oauth",
];

const principles = [
  "simple systems last longer",
  "edge cases show up early",
  "debug first, optimize later",
  "consistency matters more than speed",
  "if it breaks, fix the root cause",
];

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay }}
    >
      {children}
    </motion.div>
  );
}

function SignalItem({ tag, text }: { tag: string; text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] font-body font-medium uppercase tracking-[0.16em] text-white/80 mt-0.5 shrink-0">
        {tag}
      </span>
      <span className="body-copy text-sm md:text-base">{text}</span>
    </li>
  );
}

function Section({
  id,
  badge,
  title,
  children,
}: {
  id: string;
  badge: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="px-6 md:px-12 lg:px-20 py-24 bg-black">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="section-badge">{badge}</span>
          <h2 className="section-heading">{title}</h2>
        </Reveal>
        <Reveal delay={0.06}>{children}</Reveal>
      </div>
    </section>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 170, damping: 28 });

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      duration: 1,
      wheelMultiplier: 0.95,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-black overflow-visible">
      <motion.div
        className="fixed top-0 left-0 right-0 z-[90] h-[2px] origin-left bg-white/90"
        style={{ scaleX: progress }}
      />

      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl relative h-14">
          <div className="h-12 w-12 rounded-full absolute left-0 top-1/2 -translate-y-1/2 liquid-glass flex items-center justify-center text-white font-heading italic text-lg">
            AC
          </div>

          <div className="liquid-glass rounded-full h-14 px-3 sm:px-5 flex items-center justify-between gap-2 max-w-5xl mx-auto">
            <nav className="hidden md:flex items-center gap-4 lg:gap-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-foreground/90 font-body transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a href="mailto:adrielclinton@gmail.com" className="ml-auto">
              <Button className="bg-white text-black hover:bg-white/90 rounded-full h-10 px-5">
                get in touch <ArrowUpRight className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </header>

      <main>
        <section
          id="home"
          className="relative min-h-[1000px] h-[1000px] bg-black overflow-hidden px-6"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_20%,rgba(255,255,255,0.13),transparent_40%),radial-gradient(circle_at_74%_12%,rgba(127,176,255,0.16),transparent_38%),radial-gradient(circle_at_50%_80%,rgba(255,255,255,0.06),transparent_46%)]" />
          <div className="noise-layer absolute inset-0 opacity-30" />
          <div className="absolute inset-0 bg-black/5 z-0" />
          <div className="absolute bottom-0 left-0 right-0 z-[1] h-[300px] bg-gradient-to-b from-transparent to-black" />

          <div className="relative z-10 mx-auto max-w-6xl pt-[180px] h-full flex flex-col">
            <Reveal>
              <div className="liquid-glass rounded-full inline-flex items-center gap-3 py-1.5 pl-1.5 pr-4 w-fit">
                <span className="rounded-full bg-white text-black text-xs font-semibold px-3 py-1 font-body">
                  home
                </span>
                <span className="text-white/80 text-xs sm:text-sm font-body font-light">
                  no fluff. just signal.
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-7 text-5xl sm:text-6xl md:text-7xl lg:text-[5.3rem] font-heading italic text-foreground leading-[0.82] tracking-[-3px] max-w-4xl">
                hi....
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-8 max-w-2xl body-copy text-base md:text-lg">
                i build systems that hold up.
                real time apps, chrome extensions, backend flows. clean on the
                surface. solid underneath.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#projects">
                  <Button variant="liquid" size="lg" className="px-8">
                    see my work <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
                <a href="mailto:adrielclinton@gmail.com">
                  <Button variant="ghost" size="lg" className="px-8 text-white">
                    get in touch
                  </Button>
                </a>
              </div>
            </Reveal>

            <p className="mt-auto pb-10 body-copy text-xs tracking-[0.16em] uppercase">
              scroll down. i'll show you how i think and what i build.
            </p>
          </div>
        </section>

        <Section id="about" badge="about" title="hey, i'm clinton.">
          <div className="mt-8 liquid-glass rounded-[30px] p-7 md:p-10">
            <p className="body-copy text-base md:text-lg">
              i build things that look simple and behave right. most of the
              work happens under the hood.
            </p>
            <p className="body-copy text-base md:text-lg mt-4">
              i work on meeting tools, transcripts, live data, cross platform
              integrations. a lot of it is syncing state across services and
              handling edge cases.
            </p>
            <p className="body-copy text-base md:text-lg mt-4">
              i use what fits the problem. no fixed stack, no attachment to
              tools.
            </p>
          </div>
          <p className="body-copy text-xs tracking-[0.14em] uppercase mt-7">
            you're probably thinking: cool, but what do i actually work on?
          </p>
        </Section>

        <Section id="what-i-work-on" badge="what i work on" title="this is what i spend time on.">
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {whatIWorkOn.map((item) => (
              <div key={item} className="liquid-glass rounded-2xl px-4 py-4">
                <p className="text-white/85 font-body text-sm">{item}</p>
              </div>
            ))}
          </div>
          <p className="body-copy text-xs tracking-[0.14em] uppercase mt-7">
            now ur thinking have i shipped this in real scenarios? hmmmmm
          </p>
        </Section>

        <Section id="experience" badge="experience" title="proof through work.">
          <div className="mt-8 grid gap-5">
            <article className="liquid-glass rounded-[30px] p-7 md:p-10">
              <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-[0.9]">
                converse.ai, software engineer
              </h3>
              <p className="body-copy mt-4 text-base">
                worked on tools that run during live meetings. failure is
                visible immediately.
              </p>
              <ul className="mt-4 space-y-2.5">
                <SignalItem tag="ship" text="built a chrome extension sidebar for live transcripts and insights" />
                <SignalItem tag="auth" text="implemented google oauth and user management with supabase" />
                <SignalItem tag="flow" text="handled backend flows using apis and webhooks" />
                <SignalItem tag="sync" text="worked on integrations for microsoft teams and zoom" />
              </ul>
              <p className="body-copy mt-4 text-base">
                focus was keeping everything in sync during live sessions.
              </p>
            </article>

            <article className="liquid-glass rounded-[30px] p-7 md:p-10">
              <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-[0.9]">
                converse.ai, intern
              </h3>
              <p className="body-copy mt-4 text-base">
                earlier stage work, more setup and experimentation.
              </p>
              <ul className="mt-4 space-y-2.5">
                <SignalItem tag="build" text="built a google meet extension for real time transcription" />
                <SignalItem tag="ingest" text="integrated recall.ai for meeting and calendar data" />
                <SignalItem tag="backend" text="wrote backend logic using supabase edge functions" />
              </ul>
              <p className="body-copy mt-4 text-base">
                learned fast that local success does not mean stable systems.
              </p>
            </article>
          </div>
          <p className="body-copy text-xs tracking-[0.14em] uppercase mt-7">
            now for independent builds i owned end to end.
          </p>
        </Section>

        <Section id="projects" badge="projects" title="built independently.">
          <div className="mt-8 grid gap-5">
            <article className="liquid-glass rounded-[30px] p-7 md:p-10">
              <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-[0.9]">
                qualisoil
              </h3>
              <p className="body-copy mt-4 text-base">
                full stack system with hardware input.
              </p>
              <ul className="mt-4 space-y-2.5">
                <SignalItem tag="sense" text="built a web app for real time soil data" />
                <SignalItem tag="link" text="connected arduino sensors over bluetooth" />
                <SignalItem tag="infer" text="handled data flow and basic ai insights" />
              </ul>
              <p className="body-copy mt-4 text-base">
                main problem was consistency between hardware and backend.
              </p>
            </article>

            <article className="liquid-glass rounded-[30px] p-7 md:p-10">
              <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-[0.9]">
                searchlyzer
              </h3>
              <p className="body-copy mt-4 text-base">
                started as seo tooling, shifted into monitoring.
              </p>
              <ul className="mt-4 space-y-2.5">
                <SignalItem tag="watch" text="chrome extension that tracks live chat content" />
                <SignalItem tag="detect" text="detects patterns using nlp and rule based logic" />
                <SignalItem tag="score" text="built scoring and alert system" />
                <SignalItem tag="guard" text="added site blocking with override" />
              </ul>
              <p className="body-copy mt-4 text-base">
                focus was handling live updates without lag.
              </p>
            </article>
          </div>
          <p className="body-copy text-xs tracking-[0.14em] uppercase mt-7">
            if you're wondering about stack, here's the toolkit.
          </p>
        </Section>

        <Section id="skills" badge="skills" title="i work end to end.">
          <div className="mt-8 flex flex-wrap gap-2.5">
            {skills.map((item) => (
              <span
                key={item}
                className="liquid-glass rounded-full px-3 py-1 text-xs text-white/80 font-body"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="body-copy text-xs tracking-[0.14em] uppercase mt-7">
            tools are one part. approach is the bigger part.
          </p>
        </Section>

        <Section id="how-i-work" badge="how i work" title="i care about reliability.">
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {principles.map((item) => (
              <div key={item} className="liquid-glass rounded-2xl p-4">
                <p className="text-white/85 font-body text-sm">{item}</p>
              </div>
            ))}
          </div>
          <p className="body-copy text-xs tracking-[0.14em] uppercase mt-7">
            this is the operating mindset behind my work.
          </p>
        </Section>

        <Section id="current" badge="current" title="this is where my time goes.">
          <div className="mt-8 liquid-glass rounded-[30px] p-7 md:p-10">
            <ul className="space-y-2.5">
              <SignalItem tag="stability" text="improving meeting systems" />
              <SignalItem tag="latency" text="reducing failure in real time flows" />
              <SignalItem tag="pipeline" text="cleaning backend event pipelines" />
              <SignalItem tag="ownership" text="building complete systems, not isolated parts" />
            </ul>
          </div>
          <p className="body-copy text-xs tracking-[0.14em] uppercase mt-7">
            that's the context. if you're building something real, let's talk.
          </p>
        </Section>

        <Section id="contact" badge="contact" title="if you are building something messy or real, reach out.">
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <a
              href="https://github.com/elecxDev"
              target="_blank"
              rel="noreferrer"
              className="liquid-glass rounded-2xl p-5 text-white/80 font-body text-sm flex items-center gap-2 hover:text-white transition-colors"
            >
              <ArrowUpRight className="h-4 w-4" /> github: elecxDev
            </a>
            <a
              href="https://linkedin.com/in/adrielclinton"
              target="_blank"
              rel="noreferrer"
              className="liquid-glass rounded-2xl p-5 text-white/80 font-body text-sm flex items-center gap-2 hover:text-white transition-colors"
            >
              <ArrowUpRight className="h-4 w-4" /> linkedin: adrielclinton
            </a>
            <a
              href="mailto:adrielclinton@gmail.com"
              className="liquid-glass rounded-2xl p-5 text-white/80 font-body text-sm flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" /> adrielclinton@gmail.com
            </a>
          </div>
        </Section>
      </main>

      <footer className="px-6 md:px-12 lg:px-20 pt-6 pb-20 bg-black">
        <div className="mx-auto max-w-5xl liquid-glass-strong rounded-[32px] p-8 md:p-10 text-center">
          <p className="font-heading italic text-white text-3xl md:text-4xl">
            built without unnecessary fluff.
          </p>
        </div>
      </footer>
    </div>
  );
}
