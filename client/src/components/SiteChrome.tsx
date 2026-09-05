/*
 * Tectonic Editorial reminder: every inner page is a project-sheet continuation.
 * Keep page numbers, coordinate labels, ember markers, and asymmetric composition.
 */
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Facebook, Instagram, Menu, Phone, Sparkles, X } from "lucide-react";
import { ReactNode, useEffect, useState } from "react";

const WHITE_LOGO = "/images/star-angels-logo-white_034071df.png";
const DARK_LOGO = "/images/star-angels-logo-dark_9833f879.png";

const pageLinks = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Work", "/work"],
  ["Gallery", "/gallery"],
  ["Procurement", "/procurement"],
  ["Contact", "/contact"],
];

const secondaryLinks = [
  ["Founder", "/founder"],
  ["Approach", "/approach"],
  ["Team", "/team"],
  ["FAQ", "/faq"],
];

const pageNumbers: Record<string, string> = {
  "/about": "01",
  "/founder": "02",
  "/services": "03",
  "/approach": "04",
  "/work": "05",
  "/gallery": "10",
  "/procurement": "06",
  "/team": "07",
  "/faq": "08",
  "/contact": "09",
};

const pageMeta: Record<string, { title: string; description: string }> = {
  "/about": { title: "About Star Angels | Construction & Finishing in Addis Ababa", description: "Learn about Star Angels Construction PLC, founded in Addis Ababa in 2016 and focused on high-rise construction and finishing." },
  "/founder": { title: "About the Founder | Star Angels", description: "Meet Yared Kebede, General Manager and founder of Star Angels Construction PLC." },
  "/services": { title: "Services | Star Angels Construction & Finishing", description: "Explore Star Angels specialist services: structural and civil construction, high-rise painting, glass solutions, building decoration, facade and structural maintenance, facade renovation, and consultancy." },
  "/approach": { title: "How We Work | Star Angels", description: "See how Star Angels scopes, plans, accesses, executes, and hands over construction and finishing work." },
  "/work": { title: "Selected Work | Star Angels", description: "Review selected project names associated with Star Angels Construction PLC in Addis Ababa." },
  "/gallery": { title: "Project Gallery | Star Angels", description: "Explore a developing visual archive of Star Angels construction, finishing, facade, glazing, and high-rise work in Addis Ababa." },
  "/procurement": { title: "Procurement Review | Star Angels", description: "Tender-ready information and documentation placeholders for procurement and evaluation teams." },
  "/team": { title: "Leadership Team | Star Angels", description: "Meet the Star Angels leadership team across management, quality, audit, marketing, and architecture." },
  "/faq": { title: "FAQ | Star Angels Construction & Finishing", description: "Answers for owners, developers, property managers, architects, and procurement teams considering Star Angels." },
  "/contact": { title: "Contact Star Angels | Addis Ababa", description: "Request a quote, call the General Manager, message WhatsApp, or find Star Angels on Bole Road in Addis Ababa." },
};

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? "brand--light" : ""}`} href="/" aria-label="Star Angels home">
      <img src={light ? WHITE_LOGO : DARK_LOGO} alt="Star Angels Construction PLC" className="brand__official-logo" />
    </a>
  );
}

function PageNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
      <div className="nav-inner">
        <Logo light={!scrolled} />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {pageLinks.slice(1).map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <a className="nav-phone" href="tel:+251913790984"><Phone size={14} /><span>+251 913 790 984</span></a>
          <button className="nav-menu" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {menuOpen && <div className="mobile-nav mobile-nav--inner">{pageLinks.map(([label, href], index) => <a key={href} href={href} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{label}<ArrowUpRight size={16} /></a>)}<a className="mobile-nav__call" href="tel:+251913790984"><Phone size={16} /> Call the General Manager</a></div>}
    </header>
  );
}

export function Reveal({ children, className = "", delay = 0, y = 24 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}>{children}</motion.div>;
}

export function PageMarker({ number, label, light = false }: { number: string; label: string; light?: boolean }) {
  return <div className={`section-marker ${light ? "section-marker--light" : ""}`}><span className="section-marker__number">{number}</span><span className="section-marker__rule" /><span className="section-marker__label">{label}</span></div>;
}

export function PageHeader({ number, eyebrow, title, intro, image, imageAlt }: { number: string; eyebrow: string; title: ReactNode; intro: string; image: string; imageAlt: string }) {
  return <section className="inner-hero section-dark"><div className="inner-hero__image"><img src={image} alt={imageAlt} fetchPriority="high" /><div className="inner-hero__shade" /></div><div className="page-width inner-hero__inner"><PageMarker number={number} label={eyebrow} light /><Reveal className="inner-hero__copy" delay={0.1}><p className="kicker">Star Angels / Addis Ababa</p><h1>{title}</h1><p className="inner-hero__intro">{intro}</p></Reveal></div><span className="inner-hero__datum">08°59' N / 38°45' E</span></section>;
}

export function PageCTA({ title = "Bring us the building — from the ground up, or the finish alone.", copy = "We will help you scope access, materials, timeline, and handover." }: { title?: string; copy?: string }) {
  return <section className="page-cta section-dark"><div className="page-width page-cta__inner"><div><p className="kicker">Start a conversation</p><h2>{title}</h2><p>{copy}</p></div><a className="btn btn--accent" href="/contact">Get a Quote <ArrowUpRight size={16} /></a></div></section>;
}

function Footer() {
  return <footer className="site-footer section-dark"><div className="page-width footer__top"><Logo light /><p>Construction and finishing for the buildings people look up to.</p><a className="footer__up" href="#top" aria-label="Back to top"><ArrowUpRight size={18} /></a></div><div className="page-width footer__grid footer__grid--four"><div><span className="footer__label">NAVIGATE</span>{[...pageLinks, ...secondaryLinks].map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div><div><span className="footer__label">CONTACT</span><a href="tel:+251913790984">+251 913 790 984</a><a href="tel:+251924451560">+251 924 451 560</a><a href="mailto:starangelsconstructionplc@gmail.com">starangelsconstructionplc@gmail.com</a><span>Bole Road, Addis Ababa, Ethiopia</span></div><div><span className="footer__label">PROCUREMENT</span><a href="/procurement">Review credentials</a><a href="/work">View project names</a><span>© Star Angels — Founded 2016.</span></div><div><span className="footer__label">FOLLOW</span><a href="https://www.facebook.com/profile.php?id=61594033653971" target="_blank" rel="noreferrer">Facebook <Facebook size={14} /></a><a href="https://www.instagram.com/starangelsconstruction" target="_blank" rel="noreferrer">Instagram <Instagram size={14} /></a></div></div><div className="page-width footer__bottom"><span>Construction &amp; Finishing, Addis Ababa.</span><span>Legal name: Star Angels Construction PLC</span></div></footer>;
}

function normalizedPath(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
}

export function PageShell({ children }: { children: ReactNode }) {
  const currentPage = typeof window !== "undefined" ? pageNumbers[normalizedPath(window.location.pathname)] ?? "00" : "00";
  useEffect(() => {
    const path = normalizedPath(window.location.pathname);
    const meta = pageMeta[path];
    if (!meta) return;
    document.title = meta.title;
    const url = `${window.location.origin}${path}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", meta.description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", meta.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", meta.description);
  }, []);
  return <div id="top" className="site-shell inner-page"><PageNav /><aside className="index-rail" aria-label="Page index"><span className="index-rail__brand">SA / {currentPage}</span><div className="index-rail__line" /><span className="index-rail__vertical">CONSTRUCTION &amp; FINISHING · ADDIS ABABA</span><span className="index-rail__coordinate">08°59' N / 38°45' E</span></aside><main>{children}</main><Footer /><a className="whatsapp-float" href="https://wa.me/251913790984" target="_blank" rel="noreferrer" aria-label="Chat with Star Angels on WhatsApp"><Sparkles size={20} /><span>WhatsApp</span></a></div>;
}
