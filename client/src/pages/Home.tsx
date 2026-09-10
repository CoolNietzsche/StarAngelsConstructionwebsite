/*
 * Tectonic Editorial reminder: compose the page like an architectural dossier.
 * Graphite, warm mineral white, ember markers, offset columns, visible structure.
 * Photography must carry the emotion; text must stay exact and procurement-ready.
 */
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Facebook,
  FileCheck2,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MoveUpRight,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

const HERO_IMAGE = "/images/star_angels_01_hero_635ad7d7.webp";
const BRAND_INTRO_IMAGE = "/images/star_angels_02_brand_intro_11f0b72b.webp";
const STRUCTURAL_IMAGE = "/images/20260822_103127_56eb0e53.jpg";
const FOUNDATION_IMAGE = "/images/20260822_102654_24a0e43d.jpg";
const REINFORCEMENT_IMAGE = "/images/20260822_102620_e1b83017.jpg";
const FORMWORK_IMAGE = "/images/20260822_103122_a25b5275.jpg";
const CONCRETE_IMAGE = "/images/20260718_123150_c95d4037.jpg";
const PAINTING_IMAGE = "/images/star_angels_03_painting_42a65dca.webp";
const GLASS_IMAGE = "/images/star_angels_04_glass_6595aba1.webp";
const INTERIOR_IMAGE = "/images/star_angels_05_interior_1f2067d8.webp";
const CLEANING_IMAGE = "/images/star_angels_06_cleaning_669e53fa.webp";
const RENOVATION_IMAGE = "/images/star_angels_07_renovation_c22e4e33.webp";
const CONSULTANCY_IMAGE = "/images/star_angels_08_consultancy_60970b0a.webp";
const ABOUT_IMAGE = "/images/star_angels_09_about_91b73d1f.webp";
const WHY_IMAGE = "/images/star_angels_10_why_1279d685.webp";
const PORTFOLIO_A = "/images/star_angels_16_portfolio_a_66e50b37.webp";
const PORTFOLIO_B = "/images/star_angels_17_portfolio_b_830c0502.webp";
const PORTFOLIO_C = "/images/star_angels_18_portfolio_c_b36b9eaa.webp";
const TEAM_IMAGE = "/images/star_angels_19_team_d82cd949.webp";
const CONTACT_IMAGE = "/images/star_angels_20_contact_e1d2d591.webp";
const FOOTER_IMAGE = "/images/star_angels_21_footer_b93ad6c6.webp";
const WHITE_LOGO = "/images/star-angels-logo-white_034071df.png";
const DARK_LOGO = "/images/star-angels-logo-dark_9833f879.png";
const FOUNDER_PORTRAIT = "/images/yared-kebede-founder-portrait_9e1d8bd1.webp";
const HIBIST_PORTRAIT = "/images/hibist.jpg";
const BIRHANU_PORTRAIT = "/images/birhanu.jpg";
const TAMRAT_PORTRAIT = "/images/tamrat.jpg";

const services = [
  {
    index: "01",
    title: "Structural & Civil Construction",
    short: "Foundations, reinforcement, formwork, and concrete work delivered in-house.",
    body: "Foundations, reinforcement, formwork, and concrete work delivered in-house — the structural scope everything else on this list gets built on.",
    image: STRUCTURAL_IMAGE,
  },
  {
    index: "02",
    title: "High-Rise Painting",
    short: "Tower-scale painting, planned around access, weather, and occupancy.",
    body: "From single facades to full tower recoats, planned around access, weather, and occupancy so your building looks new without disrupting the people inside it.",
    image: PAINTING_IMAGE,
  },
  {
    index: "03",
    title: "Glass Solutions",
    short: "Measured, cut, and fitted glazing for a precise structural finish.",
    body: "Every pane measured, cut, and fitted for a precise structural finish — mirrors, curtain walls, and specialty glazing handled by technicians trained for height.",
    image: GLASS_IMAGE,
  },
  {
    index: "04",
    title: "Building Decoration",
    short: "Finishes that move interiors and exteriors from functional to memorable.",
    body: "Interiors and exteriors taken from functional to memorable, aligning finishes with how the space is actually used.",
    image: INTERIOR_IMAGE,
  },
  {
    index: "05",
    title: "Facade & Structural Maintenance",
    short: "Rope-access and lift-based maintenance for the surfaces you see.",
    body: "Rope-access and lift-based cleaning that keeps glass, stone, and metal surfaces maintained year-round, not just after a one-time job.",
    image: CLEANING_IMAGE,
  },
  {
    index: "06",
    title: "Facade Renovation",
    short: "Repair, resealing, and refinishing in one coordinated scope.",
    body: "Aging exteriors restored to current standards: structural repair, resealing, and refinishing in one coordinated scope.",
    image: RENOVATION_IMAGE,
  },
  {
    index: "07",
    title: "Consultancy",
    short: "A realistic view of scope, cost, and access before budget is committed.",
    body: "Before you commit budget, we scope the finishing work realistically — what it will actually take, cost, and require access-wise.",
    image: CONSULTANCY_IMAGE,
  },
];

const capabilityPhotos = [
  ["Foundation", FOUNDATION_IMAGE, "Foundation work on a Star Angels site"],
  ["Reinforcement", REINFORCEMENT_IMAGE, "Reinforcement grid on a Star Angels site"],
  ["Formwork", FORMWORK_IMAGE, "Formwork assembly on a Star Angels site"],
  ["Concrete", CONCRETE_IMAGE, "Concrete work on a Star Angels site"],
];

const process = [
  ["01", "Site Assessment", "We walk the building, assess access, and scope the real condition of the surface or glazing."],
  ["02", "Proposal & Planning", "A clear, itemized plan: materials, timeline, safety protocol, and cost."],
  ["03", "Access & Safety Setup", "Rope access, lifts, or scaffolding — whatever the building and job require, set up to code."],
  ["04", "Execution", "Skilled technicians carry out the work with minimal disruption to occupants."],
  ["05", "Quality Check & Handover", "Final inspection against the original scope before sign-off."],
];

const projects = ["La'Gahare", "Eagle Hills", "East African Holding", "Piassa", "PPP Project", "Tor-Hailoch", "Anbessa", "Jemo Mall", "Jemo Gym & SPA", "Tsega Condominium", "Tiyet Bet", "Grand Dima Hotel"];

const team = [
  ["YK", "Yared Kebede", "CEO & Co-Founder", FOUNDER_PORTRAIT],
  ["HK", "Hibist Kebede", "VP & Co-Founder", HIBIST_PORTRAIT],
  ["HE", "Henok Kebede", "Auditor", ""],
  ["BA", "Birhanu Abate", "Quality Manager", BIRHANU_PORTRAIT],
  ["MK", "Meskerem Kebede", "Marketing Manager", ""],
  ["MY", "Meron Yeshiwond", "Architect", ""],
  ["DE", "Dawit Eshetu", "Construction Manager", ""],
  ["TD", "Tamrat Dibaba", "Foreman", TAMRAT_PORTRAIT],
];

const faqs = [
  ["What areas do you serve?", "We're based in Addis Ababa and work throughout the city on high-rise and commercial buildings."],
  ["Do you handle occupied buildings?", "Yes — our access methods and scheduling are built around minimizing disruption to tenants and operations."],
  ["Can you provide documentation for tender submissions?", "Yes, we provide registration, licensing, insurance, and project-history documentation on request."],
  ["What's your typical project timeline?", "It depends on scope and building size; we provide a clear timeline as part of every proposal."],
  ["Do you offer consultancy without a full project commitment?", "Yes — our consultancy service is available standalone for planning and budgeting support."],
];

const testimonials = [
  ["Star Angels Construction Finishing has demonstrated unmatched expertise, reliability, and efficiency. One of their most impressive accomplishments was the completion of 3 blocks within just one month, a testament to their exceptional craftsmanship and attention to detail.", "Nollawi Tefera", "Project Manager, OVID Construction"],
  ["Star Angels Construction Plc has successfully completed finishing work in full compliance with the agreed contract terms, technical specifications, and required standards. Our team exhibited exceptional craftsmanship and meticulous attention to detail throughout.", "Mikiyas Bezabeh", "Acting Chief Executive Officer, National Premix Construction PLC"],
  ["Star Angels Construction Finishing PLC completed the entire project within the tight 14-day schedule agreed upon. Their management maintained excellent communication and took full responsibility for the quality and safety of the installation.", "Tesfaye Kidane", "GAF General Merchandise P.L.C."],
  ["Star Angels successfully completed the project within the agreed timeframe of 22 days. We confidently recommend Star Angels Construction Finishing PLC to any organization seeking reliable and high-quality building finishing and renovation services.", "Mekedes Bekele", "GAF General Merchandise P.L.C."],
];

const primaryNavItems = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Work", "/work"],
  ["Procurement", "/procurement"],
  ["Contact", "/contact"],
];

const footerNavItems = [...primaryNavItems, ["Founder", "/founder"], ["Approach", "/approach"], ["Team", "/team"], ["FAQ", "/faq"]];
const mobileNavItems = [["Home", "#top"], ["About", "/about"], ["Services", "/services"], ["Work", "/work"], ["Gallery", "/gallery"], ["Procurement", "/procurement"], ["Contact", "/contact"]];
const featuredPhotos = [
  ["Site access", "/images/CamScanner 23-01-2026 15.41_39fff258.jpg", "Star Angels crew on facade access work"],
  ["Site team", "/images/20260506_121229_4d364c8e.jpg", "Star Angels site team on a live project"],
  ["Workforce access", "/images/20260724_153509_5860a770.jpg", "Star Angels workforce on facade access equipment"],
  ["Crew on site", "/images/Snapchat-1536394265_8f9c3363.jpg", "Star Angels crew on site"],
];

function Reveal({ children, className = "", delay = 0, y = 24 }: { children: React.ReactNode; className?: string; delay?: number; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionMarker({ number, label, light = false }: { number: string; label: string; light?: boolean }) {
  return (
    <div className={`section-marker ${light ? "section-marker--light" : ""}`}>
      <span className="section-marker__number">{number}</span>
      <span className="section-marker__rule" />
      <span className="section-marker__label">{label}</span>
    </div>
  );
}

function Counter({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - started) / 1000, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <div ref={ref} className="stat-cell">
      <div className="stat-value">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? "brand--light" : ""}`} href="#top" aria-label="Star Angels home">
      <img src={light ? WHITE_LOGO : DARK_LOGO} alt="Star Angels Construction PLC" className="brand__official-logo" />
    </a>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const { scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const reduce = useReducedMotion();
  const heroImageRef = useRef<HTMLImageElement | null>(null);
  const heroY = useTransform(scrollYProgress, [0, 0.4], [0, reduce ? 0 : 80]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Star Angels quote request — ${data.get("service") || "General inquiry"}`);
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nService: ${data.get("service")}\n\n${data.get("message")}`);
    window.location.href = `mailto:info@starangelsconstruction.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div id="top" className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX: progressScale }} aria-hidden="true" />

      <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
        <div className="nav-inner">
          <Logo light={!scrolled} />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {primaryNavItems.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="nav-phone" href="tel:+251913790984"><Phone size={14} /> <span>+251 913 790 984</span></a>
            <button className="nav-menu" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
              {mobileNavItems.map(([label, href], index) => (
                <a className="mobile-nav__link" key={href} href={href} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{label}<ArrowUpRight size={16} /></a>
              ))}
              <a className="mobile-nav__call" href="tel:+251913790984"><Phone size={16} /> Call the CEO</a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <aside className="index-rail" aria-label="Page sections">
        <span className="index-rail__brand">SA / 01</span>
        <div className="index-rail__line" />
        <span className="index-rail__vertical">CONSTRUCTION &amp; FINISHING · ADDIS ABABA</span>
      </aside>

      <main>
        <section className="hero section-dark" aria-labelledby="hero-heading">
          <div className="hero__grid" />
          <motion.div className="hero__image-wrap" style={{ y: heroY }}>
            <img ref={heroImageRef} src={HERO_IMAGE} alt="Rope-access technicians finishing a glass facade at height" className="hero__image" fetchPriority="high" />
            <div className="hero__image-shade" />
          </motion.div>
          <div className="hero__content page-width">
            <Reveal className="hero__eyebrow" delay={0.1} y={10}><span>AD / 2016 — PRESENT</span><span className="dot" /><span>CONSTRUCTION &amp; FINISHING</span></Reveal>
            <Reveal delay={0.22} y={24}>
              <h1 id="hero-heading">From Foundation<br />to <em>Finish.</em></h1>
            </Reveal>
            <Reveal className="hero__lower" delay={0.36} y={18}>
              <p>Addis Ababa's construction and finishing contractor, offering full-scope solutions for high-rise buildings.</p>
              <div className="hero__actions">
                <a className="btn btn--accent" href="#contact">Get a Quote <ArrowUpRight size={16} /></a>
                <button className="text-link text-link--light" type="button" onClick={() => goTo("work")}>See Our Work <ArrowDownRight size={16} /></button>
              </div>
            </Reveal>
          </div>
          <div className="hero__datum hero__datum--top">08°59' N / 38°45' E</div>
          <div className="hero__datum hero__datum--bottom">STRUCTURE TO SKYLINE<span className="datum-line" /></div>
          <button className="hero__scroll" type="button" onClick={() => goTo("services")} aria-label="Scroll to services"><span>Scroll to explore</span><ArrowDownRight size={17} /></button>
        </section>

        <section className="capability-strip section-dark" aria-labelledby="capability-heading">
          <div className="page-width">
            <SectionMarker number="02" label="BUILT, NOT JUST FINISHED" light />
            <div className="capability-strip__heading">
              <Reveal><h2 id="capability-heading">Every project starts<br /><em>below the surface.</em></h2></Reveal>
              <Reveal delay={0.1}><p>Foundations, reinforcement, and formwork — the structural work behind every facade Star Angels finishes.</p></Reveal>
            </div>
            <div className="capability-strip__grid">
              {capabilityPhotos.map(([label, image, alt], index) => <Reveal key={label} delay={index * 0.06} className="capability-card"><img src={image} alt={alt} loading="lazy" /><div className="capability-card__veil" /><span>{label}</span></Reveal>)}
            </div>
          </div>
        </section>

        <section className="intro section-mineral" id="about" aria-labelledby="intro-heading">
          <div className="page-width intro__layout">
            <SectionMarker number="03" label="THE SPECIALIST" />
            <Reveal className="intro__headline" delay={0.08}>
              <p className="kicker">Every finish stands on structure done right.</p>
              <h2 id="intro-heading">We build it. <span>Then</span> we finish it.</h2>
            </Reveal>
            <Reveal className="intro__copy" delay={0.16}>
              <p>Star Angels performs the structural work — foundations, reinforcement, concrete — and the finishing work that follows: paint, glass, and facade. One team, accountable for the building from the ground up to the last impression at street level.</p>
              <a className="text-link" href="#story">Meet the company <ArrowUpRight size={16} /></a>
            </Reveal>
          </div>
          <div className="intro__image" aria-hidden="true"><img src={BRAND_INTRO_IMAGE} alt="" loading="lazy" /><span>03 / COMPANY POSITION</span></div>
          <div className="ticker" aria-label="Star Angels services marquee">
            <div className="ticker__track">
              {[...services, ...services].map((service, index) => <span key={`${service.index}-${index}`}>{service.title} <i>✳</i></span>)}
            </div>
          </div>
        </section>

        <section className="services section-mineral" id="services" aria-labelledby="services-heading">
          <div className="page-width">
            <SectionMarker number="04" label="WHAT WE DO" />
            <div className="services__heading">
              <Reveal><h2 id="services-heading">The work <em>between</em><br />structure and sky.</h2></Reveal>
              <Reveal delay={0.1}><p>Six specialist services for the surfaces that define how a building is experienced.</p></Reveal>
            </div>
            <div className="services__layout">
              <div className="service-list" role="tablist" aria-label="Services">
                {services.map((service, index) => (
                  <button key={service.index} className={`service-list__item ${activeService === index ? "is-active" : ""}`} type="button" onClick={() => setActiveService(index)} role="tab" aria-selected={activeService === index}>
                    <span className="service-list__index">{service.index}</span>
                    <span className="service-list__title">{service.title}</span>
                    <ChevronRight size={18} className="service-list__arrow" />
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.article key={services[activeService].index} className="service-feature" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}>
                  <div className="service-feature__image-wrap"><img src={services[activeService].image} alt={`${services[activeService].title} at a high-rise building`} className="service-feature__image" loading="lazy" /><span className="image-corner image-corner--tl" /><span className="image-corner image-corner--br" /></div>
                  <div className="service-feature__copy"><span className="service-feature__index">SERVICE / {services[activeService].index}</span><h3>{services[activeService].title}</h3><p>{services[activeService].body}</p><a className="text-link" href="#contact">Discuss this service <ArrowUpRight size={16} /></a></div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="stats section-dark" aria-label="Star Angels proof points">
          <div className="stats__texture" />
          <div className="page-width stats__inner">
            <SectionMarker number="05" label="BY THE NUMBERS" light />
            <div className="stats__grid">
              <Counter value={50} suffix="+" label="Projects completed" />
              <Counter value={98} suffix="%" label="Client satisfaction" />
              <Counter value={2016} label="Founded in Addis" />
              <Counter value={6} label="Specialist services" />
            </div>
          </div>
        </section>

        <section className="story section-mineral" id="story" aria-labelledby="story-heading">
          <div className="page-width story__layout">
            <SectionMarker number="06" label="THE STORY" />
            <div className="story__image-col"><div className="story__image-wrap"><img src={ABOUT_IMAGE} alt="Star Angels construction finishing work in Addis Ababa" loading="lazy" /><span className="story__image-note">THE PEOPLE BEHIND THE LAST IMPRESSION</span></div><span className="vertical-label">EST. ADDIS ABABA / 2016</span></div>
            <Reveal className="story__copy" delay={0.1}>
              <p className="kicker">From local contractor to specialist team.</p>
              <h2 id="story-heading">Built for the<br /><span>visible work.</span></h2>
              <p>Star Angels began in Addis Ababa in 2016 with a simple idea: buildings should be built and finished with the same precision, from the foundation to the last coat of paint. What started as a local contracting outfit has grown into a specialist team trusted with structural, glazing, and facade work on some of the city's most visible buildings.</p>
              <p>Founder <strong>Yared Kebede</strong> built the company on the belief that a building is only as good as the hands that construct and finish it. Star Angels self-performs both: structural work like foundations, reinforcement, and concrete, and the finishing work — paint, glass, facade — that people actually see and touch.</p>
              <p>Today, Star Angels combines structural know-how with the technical rigor high-rise finishing demands: reinforced concrete work, rope access, precision glazing, and finishing systems built to last through Addis Ababa's climate and construction pace.</p>
              <div className="story__signature"><span>Yared Kebede</span><small>CEO & Co-Founder</small></div>
            </Reveal>
          </div>
        </section>

        <section className="approach section-dark" id="approach" aria-labelledby="approach-heading">
          <div className="approach__image-wrap"><img src={WHY_IMAGE} alt="Rope-access technician working on a high-rise glass facade" loading="lazy" /><div className="approach__image-shade" /></div>
          <div className="page-width approach__inner">
            <SectionMarker number="07" label="HOW WE WORK" light />
            <div className="approach__heading"><Reveal><h2 id="approach-heading">A clear line from<br /><em>first look</em> to handover.</h2></Reveal><Reveal delay={0.1}><p>High-rise work gets calmer when the scope, access, safety, and finish are clear from the start.</p></Reveal></div>
            <div className="process-list">
              {process.map(([index, title, copy], step) => (
                <Reveal key={index} delay={step * 0.06} className="process-item"><span className="process-item__index">{index}</span><div><h3>{title}</h3><p>{copy}</p></div><Check size={18} className="process-item__check" /></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="work section-mineral" id="work" aria-labelledby="work-heading">
          <div className="page-width">
            <SectionMarker number="08" label="SELECTED WORK" />
            <div className="work__heading"><Reveal><h2 id="work-heading">Names worth<br /><span>looking up.</span></h2></Reveal><Reveal delay={0.12}><p>Selected projects and places associated with Star Angels. Case study details and project photography are being prepared.</p></Reveal></div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <Reveal key={project} delay={index * 0.04} className="project-card">
                  {index < 3 ? <img src={index === 0 ? PORTFOLIO_A : index === 1 ? PORTFOLIO_B : PORTFOLIO_C} alt={`${project} project placeholder imagery`} loading="lazy" /> : <div className="project-card__placeholder"><Ruler size={20} /><span>Project photography<br />coming soon</span></div>}
                  <div className="project-card__veil" /><div className="project-card__meta"><span>0{index + 1} / PROJECT</span><MoveUpRight size={18} /></div><h3>{project}</h3><p>Case study and project details coming soon.</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="procurement section-ember" id="procurement" aria-labelledby="procurement-heading">
          <div className="page-width procurement__layout">
            <SectionMarker number="09" label="FOR EVALUATORS" />
            <Reveal className="procurement__heading"><p className="kicker">Document-ready by design.</p><h2 id="procurement-heading">Built for<br /><span>Procurement Review.</span></h2><p>Star Angels regularly participates in tender processes for construction and finishing work; this section gives procurement and evaluation teams what they need quickly.</p><a className="btn btn--dark" href="mailto:info@starangelsconstruction.com?subject=Procurement%20document%20request">Request documents <ArrowUpRight size={16} /></a></Reveal>
            <div className="credential-list">
              {[
                ["01", "Business registration / trade license number", "Available on request"],
                ["02", "Safety certifications & compliance", "To be provided"],
                ["03", "Insurance coverage (public liability, workers')", "To be provided"],
                ["04", "Notable delivered / institutional projects", "Use the project names above"],
                ["05", "References", "Available on request"],
              ].map(([index, title, status]) => <div className="credential" key={index}><span>{index}</span><div><strong>{title}</strong><small><ShieldCheck size={14} /> {status}</small></div><ArrowUpRight size={16} /></div>)}
            </div>
          </div>
        </section>

        <section className="featured-photos section-dark" aria-labelledby="featured-photos-heading">
          <div className="page-width">
            <div className="featured-photos__header"><Reveal><p className="kicker kicker--light">FIELD RECORD / SELECTED FRAMES</p><h2 id="featured-photos-heading">The work<br /><span>in motion.</span></h2></Reveal><Reveal delay={0.1} className="featured-photos__copy"><p>A short field record from current Star Angels teams, where access, coordination, and finishing work meet on site.</p><a className="text-link text-link--light" href="/gallery">View the full gallery <ArrowUpRight size={16} /></a></Reveal></div>
            <div className="featured-photos__grid">{featuredPhotos.map(([label, image, alt], index) => <Reveal key={image} className={`featured-photo featured-photo--${index + 1}`} delay={index * 0.06}><img src={image} alt={alt} loading="lazy" /><div className="featured-photo__veil" /><span>0{index + 1}</span><small>{label}</small></Reveal>)}</div>
          </div>
        </section>

        <section className="people section-mineral" aria-labelledby="people-heading">
          <div className="page-width">
            <SectionMarker number="10" label="LEADERSHIP" />
            <div className="people__heading"><Reveal><h2 id="people-heading">The team that<br /><em>holds the line.</em></h2></Reveal><Reveal delay={0.1}><p>Leadership, quality, audit, and architecture in one construction and finishing team.</p></Reveal></div>
            <div className="team-grid">
              {team.map(([initials, name, role, image], index) => <Reveal key={name} delay={index * 0.05} className="person-card">{image ? <img src={image} alt={`${name}, ${role} of Star Angels`} loading="lazy" /> : <div className="person-card__placeholder person-card__placeholder--dossier" aria-hidden="true"><span>SA</span><i /></div>}<div className="person-card__veil" /><div className="person-card__info"><span>{role}</span><h3>{name}</h3></div></Reveal>)}
            </div>
          </div>
        </section>

        <section className="testimonials section-dark" aria-labelledby="testimonials-heading">
          <div className="page-width testimonials__layout"><SectionMarker number="11" label="REFERENCES" light /><Reveal><p className="kicker kicker--light">Proof should come from the people who have seen the work.</p><h2 id="testimonials-heading">Client<br /><span>testimonials.</span></h2><a className="text-link text-link--light" href="mailto:info@starangelsconstruction.com?subject=Reference%20request">Request references <ArrowUpRight size={16} /></a></Reveal><div className="quote-slots">{testimonials.map(([quote, name, title], index) => <div key={name}><span className="quote-slots__index">0{index + 1}</span><blockquote>“{quote}”</blockquote><cite><strong>{name}</strong><small>{title}</small></cite></div>)}</div></div>
        </section>

        <section className="faq section-mineral" aria-labelledby="faq-heading">
          <div className="page-width faq__layout"><SectionMarker number="12" label="QUESTIONS" /><Reveal><p className="kicker">Useful answers before the first walk-through.</p><h2 id="faq-heading">Clear enough<br /><span>to move forward.</span></h2></Reveal><div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${activeFaq === index ? "is-open" : ""}`} key={question}><button type="button" onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span>0{index + 1}</span><strong>{question}</strong><ChevronDown size={18} /></button><AnimatePresence initial={false}>{activeFaq === index && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}><p>{answer}</p></motion.div>}</AnimatePresence></div>)}</div></div>
        </section>

        <section className="contact section-mineral" id="contact" aria-labelledby="contact-heading">
          <div className="contact__backdrop"><img src={CONTACT_IMAGE} alt="" loading="lazy" /></div>
          <div className="page-width contact__layout"><SectionMarker number="13" label="START A CONVERSATION" /><Reveal className="contact__heading"><p className="kicker">Bring us the building — from the ground up, or the finish alone.</p><h2 id="contact-heading">Ready to Elevate<br />Your Project?</h2><p>Let's collaborate to create something extraordinary.</p><div className="contact__direct"><a href="tel:+251913790984"><Phone size={16} /> +251 913 790 984</a><a href="https://wa.me/251913790984" target="_blank" rel="noreferrer"><Sparkles size={16} /> WhatsApp</a><a href="mailto:info@starangelsconstruction.com"><Mail size={16} /> Email us</a></div></Reveal><div className="contact__form-wrap"><form className="contact-form" onSubmit={handleSubmit}><div className="form-row"><label>Name<input required name="name" type="text" placeholder="Your name" /></label><label>Email<input required name="email" type="email" placeholder="you@company.com" /></label></div><div className="form-row"><label>Phone<input name="phone" type="tel" placeholder="+251 ..." /></label><label>Service needed<select required name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.index}>{service.title}</option>)}</select></label></div><label>Message<textarea required name="message" rows={4} placeholder="Tell us what your building needs." /></label><button className="btn btn--dark btn--wide" type="submit">Send quote request <ArrowUpRight size={16} /></button>{submitted && <p className="form-success" role="status"><Check size={16} /> Your email draft is ready to send.</p>}</form></div><div className="contact__map"><iframe title="Star Angels location on Bole Road, Addis Ababa" src="https://www.google.com/maps?q=Bole+Road,+Addis+Ababa,+Ethiopia&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div>
        </section>
      </main>

      <footer className="site-footer section-dark"><div className="footer__image" aria-hidden="true"><img src={FOOTER_IMAGE} alt="" /></div><div className="page-width footer__top"><Logo light /><p>Construction and finishing for the buildings people look up to.</p><a className="footer__up" href="#top" aria-label="Back to top"><ArrowUpRight size={18} /></a></div><div className="page-width footer__grid"><div><span className="footer__label">NAVIGATE</span>{footerNavItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div><div><span className="footer__label">CONTACT</span><a href="tel:+251913790984">+251 913 790 984</a><a href="tel:+251924451560">+251 924 451 560</a><a href="mailto:info@starangelsconstruction.com">info@starangelsconstruction.com</a><span>Bole Road, Addis Ababa, Ethiopia</span></div><div><span className="footer__label">FOLLOW</span><a href="https://www.facebook.com/profile.php?id=61594033653971" target="_blank" rel="noreferrer">Facebook <Facebook size={14} /></a><a href="https://www.instagram.com/starangelsconstruction" target="_blank" rel="noreferrer">Instagram <Instagram size={14} /></a></div></div><div className="page-width footer__bottom"><span>© Star Angels — Construction &amp; Finishing, Addis Ababa. Founded 2016.</span><span>Legal name: Star Angels Construction PLC</span></div></footer>
      <a className="whatsapp-float" href="https://wa.me/251913790984" target="_blank" rel="noreferrer" aria-label="Chat with Star Angels on WhatsApp"><Sparkles size={20} /><span>WhatsApp</span></a>
    </div>
  );
}

export default Home;
