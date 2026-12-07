import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react";
import { ThemeProvider } from "godrix-ui";
import {
  IcBadge, IcBrackets, IcCross, IcIdx, IcLabel, IcLink, IcPlate, IcRuler,
  IcSkipLink, IcTag, HudPanel, SpecSheet, TerminalLog,
} from "godrix-ui/themes/interceptor";
import { hero, log, moreWork, nav, person, process, projects, readouts, services, servicesGodrix, skills, statement, type Project } from "./content";

export type Site = "standalone" | "godrix";

const EASE = [0.2, 0.7, 0.1, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/** An <a> that looks exactly like IcButton (a <button> inside a link is invalid HTML). */
function LinkButton({ href, children, variant = "primary", size = "md", className = "" }: { href: string; children: ReactNode; variant?: "primary" | "outline"; size?: "sm" | "md"; className?: string }) {
  return <a href={href} className={`ick-btn ick-btn--${variant} ick-btn--${size} ${className}`}><span className="ick-btn__t">{children}</span><i className="ick-btn__a" aria-hidden>→</i></a>;
}

function Word({ w, p, a, b, acc }: { w: string; p: MotionValue<number>; a: number; b: number; acc: boolean }) {
  const o = useTransform(p, [a, b], [0.16, 1]);
  return <><motion.span style={{ opacity: o }} className={acc ? "is-acc" : ""}>{w}</motion.span>{" "}</>;
}

function FillStatement({ text, accent }: { text: string; accent: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="pf-fill">
      {words.map((w, i) => (
        <Word key={i} w={w} p={scrollYProgress} a={reduce ? -1 : i / words.length} b={reduce ? 0 : (i + 1) / words.length} acc={accent.includes(w.replace(/[.,;:]/g, ""))} />
      ))}
    </p>
  );
}

/** Fades its content in once. Use as="li" inside <ol>/<ul> so lists stay valid (no <div> between list and item). */
function Reveal({ children, delay = 0, className, as = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" }) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

function Header() {
  const active = useActiveSection(nav.map((n) => n.id));
  const [open, setOpen] = useState(false);
  return (
    <header className="pf-head">
      <div className="pf-wrap pf-head__bar">
        <a href="#top" className="pf-brand" aria-label={`${person.name}, home`}>
          <IcBrackets size={6}><span className="pf-brand__mark">{person.initials}</span></IcBrackets>
          <span className="pf-brand__name">{person.name}<em>{person.role}</em></span>
        </a>
        <nav className={`pf-nav ${open ? "is-open" : ""}`} aria-label="Sections">
          {nav.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? "is-on" : ""} onClick={() => setOpen(false)}>
              <IcIdx n={i + 1} bare /> {n.label}
            </a>
          ))}
        </nav>
        <div className="pf-head__end">
          <span className="pf-hide-sm"><IcBadge tone="live">Taking projects</IcBadge></span>
          <LinkButton href={`mailto:${person.email}`} size="sm" className="pf-hide-sm">Start a project</LinkButton>
          <button type="button" className="pf-menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        </div>
      </div>
    </header>
  );
}

function FlapLine() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % hero.flapWords.length), 2200); return () => clearInterval(t); }, []);
  return (
    <p className="pf-flap" aria-live="off">
      <span className="pf-flap__pre">{hero.flapPrefix}</span>
      <IcCross size={10} />
      <span className="pf-flap__w">
        <AnimatePresence mode="popLayout">
          <motion.em key={i} initial={{ rotateX: -90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} exit={{ rotateX: 90, opacity: 0 }} transition={{ duration: 0.24, ease: EASE }}>
            {hero.flapWords[i]}
          </motion.em>
        </AnimatePresence>
      </span>
    </p>
  );
}

function Hero({ site }: { site: Site }) {
  const g = site === "godrix";
  return (
    <section className="pf-hero" id={g ? "about-nikhil" : "top"}>
      <div className="pf-wrap">
        <div className="pf-hero__meta">
          <IcLabel accent>[00] {person.title}</IcLabel>
          <IcLabel dim>{person.location} → {person.reach}</IcLabel>
          <IcLabel dim>{g ? "Founder & CEO, Godrix AI Solutions" : `Est. ${person.since}`}</IcLabel>
        </div>
        <h1 className="pf-hero__title">
          {hero.lines.map((l, i) => (
            <span key={l} className="pf-line">
              <motion.span initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.1 }}>
                {i === hero.lines.length - 1 ? <>{l.replace(".", "")}<span className="pf-dot">.</span></> : l}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className="pf-hero__grid">
          <Reveal delay={0.5}>
            <FlapLine />
            <p className="pf-lead">{hero.intro}</p>
            <div className="pf-actions">
              <LinkButton href="#work">See the work</LinkButton>
              {g ? <LinkButton href="/contact.html#book" variant="outline">Book a call</LinkButton> : <LinkButton href={`mailto:${person.email}`} variant="outline">Email me</LinkButton>}
              <a className="pf-cv" href={g ? "/assets/portfolio/Nikhil-Teltumbade-CV.pdf" : person.cv} download>Download CV ↓</a>
            </div>
          </Reveal>
          <Reveal delay={0.65} className="pf-hero__hud">
            <div className="pf-me">
              <IcBrackets size={8}><img src={g ? "/assets/images/team/nikhil-teltumbade-sq.jpg" : person.photo} alt={`${person.name}, founder of Godrix`} width={96} height={96} /></IcBrackets>
              <div><strong>{person.name}</strong><span>{person.title}</span></div>
            </div>
            <IcBrackets size={12}>
              <HudPanel readouts={readouts.map((r) => ({ ...r, jitter: 0 }))} />
            </IcBrackets>
          </Reveal>
        </div>
      </div>
      <div className="pf-wrap pf-hero__ruler"><IcRuler ticks={61} labels={[String(person.since), "Now"]} /></div>
    </section>
  );
}

function SectionHead({ n, id, kicker, title, note }: { n: number; id: string; kicker: string; title: ReactNode; note?: ReactNode }) {
  return (
    <Reveal className="pf-shead">
      <div className="pf-shead__k"><IcLabel accent>[{pad(n)}] {kicker}</IcLabel></div>
      <h2 className="pf-shead__t" id={`${id}-title`}>{title}</h2>
      {note && <p className="pf-shead__n">{note}</p>}
    </Reveal>
  );
}

function ProjectRow({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal className={`pf-proj ${i % 2 ? "is-flip" : ""}`}>
      <div className="pf-proj__info">
        <div className="pf-proj__top">
          <span className="pf-proj__n">{pad(i + 1)}</span>
          <IcBadge tone={p.status.startsWith("Live") || p.status.startsWith("Free") ? "live" : "line"}>{p.status}</IcBadge>
        </div>
        <h3 className="pf-proj__name">{p.name}</h3>
        <p className="pf-proj__kind">{p.kind}</p>
        <p className="pf-proj__sum">{p.summary}</p>
        <div className="pf-tags">{p.tags.map((t) => <IcTag key={t}>{t}</IcTag>)}</div>
        {p.link && <div className="pf-proj__link"><IcLink href={p.link.href}>{p.link.label}</IcLink></div>}
      </div>
      <div className="pf-proj__spec">
        <IcBrackets size={10}><SpecSheet title={`${p.name} · spec`} specs={p.specs} /></IcBrackets>
      </div>
    </Reveal>
  );
}

function Work({ site }: { site: Site }) {
  const items = moreWork.filter((m) => site === "standalone" || m.godrix !== false);
  return (
    <section className="pf-sec" id="work" aria-labelledby="work-title">
      <div className="pf-wrap">
        <SectionHead n={1} id="work" kicker="Selected work" title={<>Products I've built<br /><span className="pf-mute">and still run.</span></>}
          note="Client platforms and Godrix's own products. Hover a spec sheet to read it." />
        <div className="pf-projects">{projects.map((p, i) => <ProjectRow key={p.name} p={p} i={i} />)}</div>
        <Reveal className="pf-more">
          <IcLabel dim>More work</IcLabel>
          <ul>
            {items.map((m, i) => (
              <li key={m.name}>
                <span className="pf-more__i">{pad(projects.length + i + 1)}</span>
                <span className="pf-more__n">{m.href ? <a href={m.href} target="_blank" rel="noreferrer">{m.name} ↗</a> : m.name}</span>
                <span className="pf-more__w">{m.what}</span>
                <span className="pf-more__m">{m.meta}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Services({ site }: { site: Site }) {
  if (site === "godrix") return <ServicesGodrix />;
  return (
    <section className="pf-sec pf-sec--panel" id="services" aria-labelledby="services-title">
      <div className="pf-wrap">
        <SectionHead n={2} id="services" kicker="Services · Godrix" title={<>What you can<br />hire us for.</>}
          note={<>Delivered through <a href={person.company} className="pf-inline">Godrix</a>, for clients anywhere in the world.</>} />
        <ol className="pf-svc">
          {services.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 0.05} className="pf-svc__row">
                <span className="pf-svc__i">{pad(i + 1)}</span>
                <span className="pf-svc__name">{s.name}</span>
                <span className="pf-svc__d">{s.detail}</span>
                <span className="pf-svc__from">{s.from}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ServicesGodrix() {
  return (
    <section className="pf-sec pf-sec--light" id="services" aria-labelledby="services-title">
      <div className="pf-wrap">
        <SectionHead n={2} id="services" kicker="Work with Godrix" title={<>What you can<br />hire us for.</>}
          note="Every project starts with a free 30-minute audit. You get a fixed quote before anything is built." />
        <ol className="pf-svc">
          {servicesGodrix.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 0.05} className="pf-svc__row">
                <span className="pf-svc__i">{pad(i + 1)}</span>
                <span className="pf-svc__name">{s.name}</span>
                <span className="pf-svc__d">{s.detail}</span>
                <a className="pf-svc__from pf-svc__link" href={s.href}>{s.cta} →</a>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="pf-sec" id="process" aria-labelledby="process-title">
      <div className="pf-wrap">
        <SectionHead n={3} id="process" kicker="How I work" title={<>No surprises,<br />from scope to support.</>} />
        <div className="pf-proc">
          <ol className="pf-proc__steps">
            {process.map((s, i) => (
              <Reveal as="li" key={s.step} delay={i * 0.06}><IcIdx n={i + 1} /><div><h3>{s.step}</h3><p>{s.text}</p></div></Reveal>
            ))}
          </ol>
          <Reveal delay={0.2} className="pf-proc__log">
            <IcLabel dim>A typical delivery, as the log sees it</IcLabel>
            <TerminalLog lines={log} interval={1100} height={300} />
          </Reveal>
        </div>
        <Reveal className="pf-stack">
          <IcLabel dim>Tools I reach for</IcLabel>
          <dl className="pf-skills">
            {skills.map((g) => (
              <div key={g.group}><dt>{g.group}</dt><dd className="pf-tags">{g.items.map((s) => <IcTag key={s}>{s}</IcTag>)}</dd></div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/** On godrixmobility.com the site script adds a Copy button beside every email link and skips links that
 *  already have one (.x-copy). Rendering it here keeps the pre-rendered HTML identical for hydration. */
function CopyMail() {
  const [done, setDone] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(person.email).then(() => { setDone(true); setTimeout(() => setDone(false), 1600); }).catch(() => {});
  };
  return (
    <span className="x-mail pf-mailrow">
      <a className="pf-contact__mail" href={`mailto:${person.email}`}>{person.email} <span aria-hidden>↗</span></a>
      <button type="button" className="x-copy" aria-label="Copy email address" onClick={copy}>{done ? "Copied" : "Copy"}</button>
    </span>
  );
}

function Contact({ site }: { site: Site }) {
  const g = site === "godrix";
  const links = [
    { k: "Email", v: person.email, href: `mailto:${person.email}` },
    { k: "LinkedIn", v: "Nikhil Teltumbade", href: person.linkedin },
    { k: "GitHub", v: "nikhilgodrix", href: person.github },
    { k: "Company", v: "godrixmobility.com", href: person.company },
    { k: "Fiverr", v: "mobiincorp · 5.0 ★", href: person.fiverr },
  ].filter((l) => !(g && (l.k === "Company" || l.k === "Email")));
  return (
    <section className="pf-sec pf-contact" id="contact" aria-labelledby="contact-title">
      <div className="pf-wrap">
        <Reveal>
          <IcLabel accent>[04] Contact</IcLabel>
          <h2 className="pf-contact__t" id="contact-title">Have something<br />to build<span className="pf-dot">?</span></h2>
          {g ? <CopyMail /> : <a className="pf-contact__mail" href={`mailto:${person.email}`}>{person.email} <span aria-hidden>↗</span></a>}
          {g && <div className="pf-actions pf-contact__cta"><LinkButton href="/contact.html#book">Book a free audit</LinkButton></div>}
        </Reveal>
        <div className="pf-contact__grid">
          <ul className="pf-contact__links">
            {links.map((l, i) => (
              <li key={l.k}>
                <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  <IcIdx n={i + 1} bare /><span className="pf-contact__k">{l.k}</span><span className="pf-contact__v">{l.v}</span><span aria-hidden>→</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="pf-contact__plate">
            <IcPlate serial="GODRIX" rev={`EST ${person.since}`} label="Company" />
            <p className="pf-legal">Godrix Analytics and Mobility Solutions Pvt. Ltd.</p>
            <p>Tell me what you want to build, who it's for and when you need it. I'll come back with questions, a scope and a price.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="pf-foot">
      <div className="pf-wrap">
        <IcRuler ticks={81} />
        <div className="pf-foot__row">
          <span>© {new Date().getFullYear()} {person.name}</span>
          <span>Built with <a href="https://www.npmjs.com/package/godrix-ui">godrix-ui</a> · Interceptor theme</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default function App({ site = "standalone" }: { site?: Site }) {
  const g = site === "godrix";
  const body = (
    <>
      <Hero site={site} />
      <section className="pf-statement" aria-label="About">
        <div className="pf-wrap pf-statement__in"><IcLabel dim>[··] About</IcLabel><FillStatement text={statement.text} accent={statement.accent} /></div>
      </section>
      <Work site={site} />
      <Services site={site} />
      <Process />
      <Contact site={site} />
    </>
  );
  return (
    <ThemeProvider theme="interceptor" className={g ? "pfg" : undefined}>
      {!g && <IcSkipLink href="#work" label="Skip to work" />}
      {!g && <Header />}
      {g ? <div className="pf-main">{body}</div> : <main id="main" className="pf-main">{body}</main>}
      {!g && <Footer />}
    </ThemeProvider>
  );
}
