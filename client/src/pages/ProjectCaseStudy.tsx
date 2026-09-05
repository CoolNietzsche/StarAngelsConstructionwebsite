/*
 * caseStudies["eagle-hills"] is unverified placeholder content for layout
 * preview only (isSample: true) — no client documentation backs it, so it
 * must not be promoted to production without real facts. Every other entry
 * here is backed by a real letter or certificate in "testimonial materials"
 * (see todo.md for the full source list and reference numbers).
 */
import { CheckCircle2, Search, Wrench } from "lucide-react";
import { PageCTA, PageHeader, PageMarker, PageShell, Reveal } from "@/components/SiteChrome";

const storyIcons = [Search, Wrench, CheckCircle2];

const caseStudies: Record<
  string,
  {
    isSample: boolean;
    name: string;
    eyebrow: string;
    heroImage: string;
    heroAlt: string;
    intro: string;
    facts: [string, string][];
    story: [string, string][];
    gallery: [string, string][];
    quote: { text: string; name: string; title: string };
    sourceNote?: string;
    relatedSlug?: string;
    relatedName?: string;
  }
> = {
  "eagle-hills": {
    isSample: true,
    name: "Eagle Hills Project",
    eyebrow: "Case Study",
    heroImage: "/images/20260506_153901_10cb2b21.jpg",
    heroAlt: "Eagle Hills tower exterior, Addis Ababa",
    intro: "A high-rise engagement covering structural work and full exterior finishing, from reinforced concrete to the finished glass facade.",
    facts: [
      ["Client", "Eagle Hills"],
      ["Location", "Addis Ababa, Ethiopia"],
      ["Project type", "High-Rise, Mixed-Use"],
      ["Scope", "Structural Construction, Glass, Painting"],
      ["Timeline", "14-Month Engagement"],
      ["Scale", "22 Stories"],
    ],
    story: [
      [
        "The Challenge",
        "The tower needed structural work and exterior finishing carried out in sequence without slowing the overall build schedule, on a site with limited street-level access and an occupied neighboring building.",
      ],
      [
        "The Approach",
        "Star Angels ran structural and civil work, reinforcement, formwork, and concrete, floor by floor, then followed directly behind with rope-access glazing and painting crews as each level reached finishing readiness, keeping structure and finish moving in parallel instead of in sequence.",
      ],
      [
        "The Outcome",
        "The building was handed over on schedule, with the facade and structural scope signed off in the same inspection pass and no disruption reported by the neighboring occupied building.",
      ],
    ],
    gallery: [
      ["Tower exterior", "/images/20260425_171520_df787677.jpg"],
      ["Site team", "/images/20260506_121229_4d364c8e.jpg"],
      ["Reinforcement grid", "/images/20260822_102637_bdaef13a.jpg"],
      ["Facade access", "/images/20260314_130701_aab6853d.jpg"],
      ["Building exterior", "/images/20251215_174336_fbe0e42b.jpg"],
      ["Construction site", "/images/20260822_112021_a467467b.jpg"],
    ],
    quote: {
      text: "Sample quote shown for layout only. Replace with a real client testimonial once confirmed.",
      name: "Client name pending",
      title: "Title pending, Eagle Hills",
    },
  },
  anbessa: {
    isSample: false,
    name: "Anbessa Project",
    eyebrow: "Case Study",
    heroImage: "/images/star_angels_03_painting_42a65dca.webp",
    heroAlt: "Exterior painting and finishing work on a high-rise building",
    intro: "External putty and paint finishing for the Anbessa 2B+G+12 building, delivered for National Premix Construction PLC as part of a combined engagement that also covered the Piassa 70/30 Corridor project.",
    facts: [
      ["Client", "National Premix Construction PLC"],
      ["Location", "Addis Ababa, Ethiopia"],
      ["Building", "Anbessa 2B+G+12 (Block 2)"],
      ["Scope", "External Putty & Paint"],
      ["Scale", "2 Basements + Ground + 12 Floors"],
      ["Combined contract value", "ETB 4,046,729.14"],
    ],
    story: [
      [
        "The Challenge",
        "National Premix Construction PLC needed reliable exterior putty and paint finishing carried through from planning and budgeting to final walkthrough, across two active blocks at once, Anbessa Block 2 and the Piassa 70/30 Corridor, without letting either schedule slip.",
      ],
      [
        "The Approach",
        "Star Angels ran the external putty and paint scope for Anbessa's Block 2 in step with the parallel Piassa engagement, maintaining clear and timely communication with National Premix Construction PLC's team throughout the planning, budgeting, and execution stages.",
      ],
      [
        "The Outcome",
        "The work was completed in full compliance with the agreed contract terms, technical specifications, and required standards, with a clean, safe, and efficient worksite maintained for the duration of the project.",
      ],
    ],
    gallery: [
      ["Exterior painting", "/images/star_angels_03_painting_42a65dca.webp"],
      ["Facade renovation", "/images/star_angels_07_renovation_c22e4e33.webp"],
      ["Building exterior", "/images/20260505_140957_02699100.jpg"],
    ],
    quote: {
      text: "Star Angels Construction Plc has successfully completed finishing work in full compliance with the agreed contract terms, technical specifications, and required standards. Our team exhibited exceptional craftsmanship and meticulous attention to detail throughout.",
      name: "Mikiyas Bezabeh",
      title: "Acting Chief Executive Officer, National Premix Construction PLC",
    },
    sourceNote: "Documentation on file: Letter of Recommendation from National Premix Construction PLC, Ref. NP/COL-56/26, dated 06/04/2026.",
    relatedSlug: "piassa",
    relatedName: "the Piassa 70/30 Corridor project",
  },
  piassa: {
    isSample: false,
    name: "Piassa",
    eyebrow: "Case Study",
    heroImage: "/images/star_angels_07_renovation_c22e4e33.webp",
    heroAlt: "Facade renovation and exterior finishing work",
    intro: "External putty and paint finishing for the Piassa 70/30 Corridor project (Blocks A and C), delivered for National Premix Construction PLC alongside the Anbessa 2B+G+12 engagement.",
    facts: [
      ["Client", "National Premix Construction PLC"],
      ["Location", "Piassa, Addis Ababa, Ethiopia"],
      ["Building", "70/30 Corridor Project (Blocks A & C)"],
      ["Scope", "External Putty & Paint"],
      ["Combined contract value", "ETB 4,046,729.14"],
    ],
    story: [
      [
        "The Challenge",
        "The 70/30 Corridor project required exterior putty and paint finishing across two separate blocks, A and C, coordinated alongside the concurrent Anbessa Block 2 engagement for the same client.",
      ],
      [
        "The Approach",
        "Star Angels scoped, budgeted, and executed the external finishing for both blocks under one coordinated plan with National Premix Construction PLC, keeping communication clear and timely from the initial planning stage through the final walkthrough.",
      ],
      [
        "The Outcome",
        "Both blocks were finished in full compliance with the agreed contract terms, technical specifications, and required standards, with the client citing exceptional craftsmanship and meticulous attention to detail.",
      ],
    ],
    gallery: [
      ["Facade renovation", "/images/star_angels_07_renovation_c22e4e33.webp"],
      ["Exterior painting", "/images/star_angels_03_painting_42a65dca.webp"],
      ["High-rise exterior", "/images/20260505_140957_02699100.jpg"],
    ],
    quote: {
      text: "Star Angels Construction Plc has successfully completed finishing work in full compliance with the agreed contract terms, technical specifications, and required standards. Our team exhibited exceptional craftsmanship and meticulous attention to detail throughout.",
      name: "Mikiyas Bezabeh",
      title: "Acting Chief Executive Officer, National Premix Construction PLC",
    },
    sourceNote: "Documentation on file: Letter of Recommendation from National Premix Construction PLC, Ref. NP/COL-56/26, dated 06/04/2026.",
    relatedSlug: "anbessa",
    relatedName: "the Anbessa 2B+G+12 project",
  },
  "jemo-mall": {
    isSample: false,
    name: "Jemo Mall",
    eyebrow: "Case Study",
    heroImage: "/images/star_angels_07_renovation_c22e4e33.webp",
    heroAlt: "Facade renovation and wall surface renovation work",
    intro: "Complete wall surface renovation and full interior and exterior painting for Jemo Mall, delivered for GAF General Merchandise P.L.C. within a tight 22-day turnaround.",
    facts: [
      ["Client", "GAF General Merchandise P.L.C."],
      ["Location", "Nifas Silk Lafto Sub-City, Addis Ababa"],
      ["Property", "Jemo Mall"],
      ["Scope", "Wall Renovation & Full Painting"],
      ["Timeline", "22 Days"],
    ],
    story: [
      [
        "The Challenge",
        "Jemo Mall's wall surfaces needed a complete renovation along with full interior and exterior painting that met Addis Ababa city administration standards, on a tight schedule.",
      ],
      [
        "The Approach",
        "Star Angels provided the scaffolding, skilled labor, and materials to renovate the wall surfaces and repaint the property inside and out, working to the city administration's required standards throughout.",
      ],
      [
        "The Outcome",
        "The project was completed within the agreed 22-day timeframe, with GAF General Merchandise confirming their confidence in recommending Star Angels for reliable, high-quality building finishing and renovation work.",
      ],
    ],
    gallery: [
      ["Facade renovation", "/images/star_angels_07_renovation_c22e4e33.webp"],
      ["Exterior painting", "/images/star_angels_03_painting_42a65dca.webp"],
    ],
    quote: {
      text: "Star Angels successfully completed the project within the agreed timeframe of 22 days. We confidently recommend Star Angels Construction Finishing PLC to any organization seeking reliable and high-quality building finishing and renovation services.",
      name: "Mekedes Bekele",
      title: "GAF General Merchandise P.L.C.",
    },
    sourceNote: "Documentation on file: Letter of Recommendation from GAF General Merchandise P.L.C., dated April 03, 2025 (Contract Ref. dated 26/06/2017 E.C.).",
  },
  "jemo-gym-spa": {
    isSample: false,
    name: "Jemo Gym & SPA",
    eyebrow: "Case Study",
    heroImage: "/images/star_angels_05_interior_1f2067d8.webp",
    heroAlt: "Interior decoration and finishing work",
    intro: "LED lighting installation, electrical work, and wall finishing with gypsum for the Jemo Gym and SPA, completed for GAF General Merchandise P.L.C. within a 14-day schedule.",
    facts: [
      ["Client", "GAF General Merchandise P.L.C."],
      ["Location", "Jemo, Addis Ababa"],
      ["Property", "Jemo Gym and SPA"],
      ["Scope", "LED Lighting, Electrical & Gypsum Finishing"],
      ["Timeline", "14 Days"],
    ],
    story: [
      [
        "The Challenge",
        "The Jemo Gym and SPA needed LED lighting systems with associated electrical work, plus wall finishes and gypsum application, completed to sub-city standards on a tight 14-day schedule.",
      ],
      [
        "The Approach",
        "Star Angels provided the professional labor and materials for the electrical and LED installation alongside the wall finishing and gypsum work, with management led by General Manager Yared Kebede maintaining direct communication throughout.",
      ],
      [
        "The Outcome",
        "The entire project was completed within the tight 14-day schedule, with the client noting excellent communication and full accountability for the quality and safety of the installation.",
      ],
    ],
    gallery: [
      ["Interior finishing", "/images/star_angels_05_interior_1f2067d8.webp"],
      ["Exterior painting", "/images/star_angels_03_painting_42a65dca.webp"],
    ],
    quote: {
      text: "Star Angels Construction Finishing PLC completed the entire project within the tight 14-day schedule agreed upon. Their management maintained excellent communication and took full responsibility for the quality and safety of the installation.",
      name: "Tesfaye Kidane",
      title: "GAF General Merchandise P.L.C.",
    },
    sourceNote: "Documentation on file: Letter of Recommendation from GAF General Merchandise P.L.C., dated 30/09/2017 E.C. (Contract Ref. 09/09/2017 E.C.).",
  },
  "tsega-condominium": {
    isSample: false,
    name: "Tsega Condominium",
    eyebrow: "Case Study",
    heroImage: "/images/20251215_174336_fbe0e42b.jpg",
    heroAlt: "Residential building exterior",
    intro: "External finishing, painting, electrical line installation, and facade lighting for a G+4 mixed-use residential building, completed for the Tsega Condominium House Cooperative Society.",
    facts: [
      ["Client", "Tsega Condominium House Cooperative Society (Tsega No. 2)"],
      ["Location", "Nifas Silk Lafto Sub-City, Woreda 15, Addis Ababa"],
      ["Building", "G+4 Mixed-Use Building"],
      ["Scope", "External Finishing, Painting, Electrical & Facade Lighting"],
    ],
    story: [
      [
        "The Challenge",
        "The cooperative's G+4 mixed-use residential building needed external finishing, painting, electrical line installation, and facade lighting completed to a high standard within an agreed schedule.",
      ],
      [
        "The Approach",
        "Star Angels carried out the external finishing, painting, and electrical and facade lighting work as one coordinated scope for the housing cooperative.",
      ],
      [
        "The Outcome",
        "The work was completed with high quality and within the agreed time limit, with the cooperative's leadership certifying Star Angels as capable and trustworthy for similar construction work going forward.",
      ],
    ],
    gallery: [
      ["Building exterior", "/images/20251215_174336_fbe0e42b.jpg"],
      ["Facade renovation", "/images/star_angels_07_renovation_c22e4e33.webp"],
    ],
    quote: {
      text: "Having completed the work with high quality and within the set time limit, we gladly certify that the company is capable and trustworthy for similar construction works.",
      name: "Shifet Aduna",
      title: "General Manager, Tsega Condominium House Cooperative Society",
    },
    sourceNote: "Documentation on file: Work Completion and Excellent Performance Certificate, Tsega Condominium House Cooperative Society (Tsega No. 2). English rendering of the original Amharic certificate.",
  },
  "tiyet-bet": {
    isSample: false,
    name: "Tiyet Bet Project",
    eyebrow: "Case Study",
    heroImage: "/images/star_angels_03_painting_42a65dca.webp",
    heroAlt: "External painting work across a multi-block project",
    intro: "External painting across a 3-block project in Tiyet Bet, completed in one month as a subcontractor to OVID Construction, working alongside Eagle Construction Finishing.",
    facts: [
      ["Client", "OVID Construction (General Contractor)"],
      ["Location", "Tiyet Bet, Addis Ababa"],
      ["Scope", "External Painting, 3 Blocks"],
      ["Timeline", "1 Month"],
      ["Collaborating firm", "Eagle Construction Finishing"],
    ],
    story: [
      [
        "The Challenge",
        "OVID Construction needed external painting, wall shaving, primary coat, putty, first coat, and second coat, completed across 3 blocks of the Tiyet Bet project.",
      ],
      [
        "The Approach",
        "Star Angels worked as a subcontractor to OVID Construction, in collaboration with Eagle Construction Finishing, to deliver the full external painting scope across all 3 blocks.",
      ],
      [
        "The Outcome",
        "All 3 blocks were completed within just one month, with OVID Construction citing exceptional craftsmanship, commitment to deadlines, and attention to detail.",
      ],
    ],
    gallery: [
      ["Exterior painting", "/images/star_angels_03_painting_42a65dca.webp"],
      ["Facade access", "/images/20260314_130701_aab6853d.jpg"],
    ],
    quote: {
      text: "Star Angels Construction Finishing has demonstrated unmatched expertise, reliability, and efficiency. One of their most impressive accomplishments was the completion of 3 blocks within just one month, a testament to their exceptional craftsmanship and attention to detail.",
      name: "Nollawi Tefera",
      title: "Project Manager, OVID Construction",
    },
    sourceNote: "Documentation on file: Letter of Recommendation from OVID Construction, Tiyet Bet Project.",
  },
  "grand-dima-hotel": {
    isSample: false,
    name: "Grand Dima Hotel",
    eyebrow: "Case Study",
    heroImage: "/images/star_angels_03_painting_42a65dca.webp",
    heroAlt: "Painting and finishing work",
    intro: "Painting and finishing work at Grand Dima Hotel, completed over a 9-day engagement with quality confirmed and no complaints raised.",
    facts: [
      ["Client", "Grand Dima Hotel"],
      ["Location", "Addis Ababa, Ethiopia"],
      ["Scope", "Painting & Finishing Work"],
      ["Timeline", "9 Days"],
    ],
    story: [
      [
        "The Challenge",
        "Grand Dima Hotel needed painting and finishing work completed quickly and to a high standard, with minimal disruption to a working hospitality property.",
      ],
      [
        "The Approach",
        "Star Angels' crew worked on site for 9 days, from the 18th to the 26th, carrying out the painting and finishing scope with quality work throughout.",
      ],
      [
        "The Outcome",
        "The work was completed with no complaints raised, and the hotel thanked the crew for the quality of the service and for using the agreed time appropriately.",
      ],
    ],
    gallery: [
      ["Exterior painting", "/images/star_angels_03_painting_42a65dca.webp"],
      ["Interior finishing", "/images/star_angels_05_interior_1f2067d8.webp"],
    ],
    quote: {
      text: "We thank you for the quality painting and finishing work you provided, and for using your time appropriately. We wish you continued good work going forward.",
      name: "Grand Dima Hotel Management",
      title: "Grand Dima Hotel",
    },
    sourceNote: "Documentation on file: Thank-you letter from Grand Dima Hotel, Ref. G/D/H/0059/17, dated 27/12/2024 E.C. English rendering of the original Amharic letter.",
  },
};

export function ProjectCaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies[params.slug];

  if (!study) {
    return (
      <PageShell>
        <PageHeader number="00" eyebrow="Case Study" title={<>Case study<br /><em>not found.</em></>} intro="This project doesn't have a case study page yet." image="/images/star_angels_01_hero_635ad7d7.webp" imageAlt="Star Angels site photography" />
        <PageCTA title="Looking for a project?" copy="See the full list of named projects." />
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHeader number="05" eyebrow={study.eyebrow} title={<>{study.name}</>} intro={study.intro} image={study.heroImage} imageAlt={study.heroAlt} />

      <section className="inner-section section-dark">
        <div className="page-width facts-band">
          <PageMarker number="06" label="PROJECT FACTS" light />
          <div className="case-study-facts">
            {study.facts.map(([label, value], i) => (
              <Reveal key={label} delay={i * 0.05}>
                <strong>{value}</strong>
                <span>{label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section section-mineral">
        <div className="page-width">
          <PageMarker number="07" label="HOW IT WENT" />
          <div className="case-study-story">
            {study.story.map(([title, copy], i) => {
              const Icon = storyIcons[i] ?? CheckCircle2;
              return (
                <Reveal key={title} className="case-study-story__card" delay={i * 0.08}>
                  <span className="case-study-story__num">0{i + 1}</span>
                  <Icon size={26} strokeWidth={1.6} />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="inner-section section-mineral">
        <div className="page-width">
          <PageMarker number="08" label="ON SITE" />
          <div className="gallery-masonry" style={{ marginTop: 40 }}>
            {study.gallery.map(([caption, image], i) => (
              <Reveal key={caption} className={`gallery-tile gallery-tile--${(i % 8) + 1}`} delay={i * 0.04}>
                <img src={image} alt={caption} loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section section-dark">
        <div className="page-width case-study-quote">
          <PageMarker number="09" label="CLIENT VOICE" light />
          <Reveal>
            <blockquote>&ldquo;{study.quote.text}&rdquo;</blockquote>
            <cite><strong>{study.quote.name}</strong><small>{study.quote.title}</small></cite>
            {study.sourceNote && <small style={{ display: "block", marginTop: 18, color: "rgba(245,242,236,.42)", fontSize: 10.5 }}>{study.sourceNote}</small>}
            {study.relatedSlug && (
              <p style={{ marginTop: 24 }}>
                <a className="text-link text-link--light" href={`/work/${study.relatedSlug}`}>Also see {study.relatedName}</a>
              </p>
            )}
          </Reveal>
        </div>
      </section>

      <PageCTA title="Have a similar project?" copy="Tell us the scope, structural or finishing, and we will help you plan it." />
    </PageShell>
  );
}
