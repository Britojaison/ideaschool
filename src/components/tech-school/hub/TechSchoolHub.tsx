"use client";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Shell from "@/components/global/Shell";
import IconMarquee from "@/components/global/IconMarquee";
import styles from "./TechSchoolHub.module.css";
import t from "./TechSections.module.css";
import TextAnimation from "@/components/ui/staggerText";

import iconBrackets from "@public/images/techpage/icon-brackets.svg";
import iconTerminal from "@public/images/techpage/icon-terminal.svg";
import iconNodes from "@public/images/techpage/icon-nodes.svg";
import iconStack from "@public/images/techpage/icon-stack.svg";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const WORKSHOP_HREF = "/tech-workshop";

const engineeringAdvantages = [
  {
    index: "01",
    tag: "DIRECT MENTORSHIP",
    title: "Engineer Mentorship, Not Course Instructors",
    description: "You learn directly from engineers who design, ship and maintain production software for real clients every day.",
    highlight: "Senior Engineers & Architects",
    icon: iconTerminal,
  },
  {
    index: "02",
    tag: "LIVE STAKES",
    title: "Real Production\nBuilds",
    description: "No toy to-do apps. Work with real auth, databases, API contracts and a live cloud deploy, reviewed like a real pull request.",
    highlight: "Production-Grade Stack",
    icon: iconStack,
  },
  {
    index: "03",
    tag: "MARKET PROOF",
    title: "Deployed, Hireable Portfolio",
    description: "Leave with a live, Git-tracked AI SaaS you can send to recruiters, clients or co-founders the same evening.",
    highlight: "Live URL, Real Repo",
    icon: iconBrackets,
  },
  {
    index: "04",
    tag: "ENGINEERING CADENCE",
    title: "Agentic Engineering Pipeline",
    description: "Work the way real teams do: specs, architecture, agentic IDE configs, code review and shipping on a deadline.",
    highlight: "Spec to Deploy Pipeline",
    icon: iconNodes,
  },
];

const whoIsItFor = [
  {
    id: "track-1",
    title: "CS & TECH STUDENTS",
    topics: [
      "Next.js & Full-Stack Fundamentals",
      "Agentic IDE Setup with Cursor & Windsurf",
      "Your First Deployed Production Project",
      "Direct Code Reviews from Senior Engineers",
    ],
    image: "/images/DSC00024.webp",
    imagePosition: "center 30%",
    bgColor: "#1e40ff",
    textColor: "#ffffff",
    secondaryTextColor: "rgba(255, 255, 255, 0.9)",
    accentColor: "#3dff9a",
    sharpShadowColor: "#3dff9a",
  },
  {
    id: "track-2",
    title: "JUNIOR DEVELOPERS",
    topics: [
      "Multi-File Refactoring with AI Agents",
      "Typed API Contracts & Relational Schemas",
      "Structured JSON Outputs & Zod Validation",
      "Git Workflows That Survive Real Teams",
    ],
    image: "/images/DSC00057.webp",
    imagePosition: "center 40%",
    bgColor: "#eef2f8",
    textColor: "#070b17",
    secondaryTextColor: "rgba(7, 11, 23, 0.85)",
    accentColor: "#1e40ff",
    sharpShadowColor: "#00c2ff",
  },
  {
    id: "track-3",
    title: "FOUNDERS SHIPPING THEIR OWN MVP",
    topics: [
      "Idea to Working SaaS Without a Dev Agency",
      "Real Auth, Database & Billing",
      "RAG Pipelines & LLM APIs in Your Product",
      "Live Cloud Deploy in a Single Day",
    ],
    image: "/images/DSC00048.webp",
    imagePosition: "center 35%",
    bgColor: "#7c3aed",
    textColor: "#ffffff",
    secondaryTextColor: "rgba(255, 255, 255, 0.9)",
    accentColor: "#3dff9a",
    sharpShadowColor: "#00c2ff",
  },
];

const techSchoolWorkImages = [
  {
    src: "/images/DSC00123.webp",
    alt: "Student building an app at a workstation",
    title: "Build",
  },
  {
    src: "/images/DSC00093.webp",
    alt: "Mentor walking through system architecture",
    title: "Architect",
    label: "Lab 02",
  },
  {
    src: "/images/DSC01109.webp",
    alt: "Hands on keyboard during a live build",
    title: "Code",
  },
  {
    src: "/images/DSC00298.webp",
    alt: "Laptop showing the IDEA foundation",
    title: "Ship",
  },
];

const commitHashes = ["a3f9c21", "7be04d8", "e15c6fa", "9d2b7e3"];

const stackWords = [
  { label: "Full-Stack", icon: iconBrackets },
  { label: "Agentic IDEs", icon: iconTerminal },
  { label: "RAG & LLM APIs", icon: iconNodes },
  { label: "Cloud Deploy", icon: iconStack },
];

const faqs = [
  {
    q: "Do I need prior experience?",
    a: "You need a basic understanding of programming concepts, such as JavaScript or Python basics. No prior AI or machine learning experience is required.",
  },
  {
    q: "What do I need to bring?",
    a: "Bring your own laptop. All stack repos, agentic IDE configs and API credits are included.",
  },
  {
    q: "Will the sessions be live?",
    a: "Yes. The workshop is a live, in-person build sprint at our studio, with mentors at your desk through the day.",
  },
  {
    q: "How long is the program?",
    a: "One full day. You design, build, test and deploy a live AI SaaS application by the end of it.",
  },
  {
    q: "Can I ask questions during sessions?",
    a: "Absolutely. Mentors review your code as you build, and you'll have access to our community for ongoing support.",
  },
  {
    q: "What makes this different from YouTube tutorials?",
    a: "Tutorials show you code. Here you architect, build and ship a real product with senior engineers reviewing your work, and you leave with a live deployment.",
  },
];

const practitioners = [
  {
    name: "Arjun Dhananjayan",
    role: "Lead Systems Architect, 88GB",
    image: "/assets/images/mentor_ARJUN.webp",
    tag: "Agentic Architecture",
  },
  {
    name: "Elamparithi",
    role: "Head of Product Engineering, 88GB",
    image: "/assets/images/wepparithi12.webp",
    tag: "Full-Stack Next.js",
  },
  {
    name: "Ajay Karthik",
    role: "AI Workflow Specialist, 88GB",
    image: "/assets/images/mentor_AJAY.webp",
    tag: "RAG & Vector DBs",
  },
  {
    name: "Chandrasoodeshwar",
    role: "Product Strategy & Cloud Lead, 88GB",
    image: "/assets/images/mentor_CHANDRU.webp",
    tag: "Cloud Deployment",
  },
];


type CodeToken = [string, string?];

const codeLines: CodeToken[][] = [
  [["// app/api/agent/route.ts", "cm"]],
  [["import", "kw"], [" { z } "], ["from", "kw"], [' "zod"', "str"], [";"]],
  [["import", "kw"], [" { retrieve } "], ["from", "kw"], [' "@/lib/rag"', "str"], [";"]],
  [],
  [["const", "kw"], [" Query = z."], ["object", "fn"], ["({ q: z."], ["string", "fn"], ["()."], ["min", "fn"], ["(1) });"]],
  [],
  [["export async function", "kw"], [" "], ["POST", "fn"], ["(req: "], ["Request", "ty"], [") {"]],
  [["  const", "kw"], [" { q } = Query."], ["parse", "fn"], ["("], ["await", "kw"], [" req."], ["json", "fn"], ["());"]],
  [["  const", "kw"], [" context = "], ["await", "kw"], [" "], ["retrieve", "fn"], ["(q, { k: 6 });"]],
  [["  // ✦ agent: added schema validation + retrieval", "ai"]],
  [["  return", "kw"], [" Response."], ["json", "fn"], ["("], ["await", "kw"], [" agent."], ["run", "fn"], ["({ q, context }));"]],
  [["}"]],
];

const terminalLines: CodeToken[][] = [
  [["$ ", "cm"], ["npm run build"]],
  [["✓ ", "ok"], ["Compiled in 4.2s"]],
  [["✓ ", "ok"], ["18 tests passed"]],
  [["$ ", "cm"], ["deploy --prod"]],
  [["▲ ", "ok"], ["Live in production"]],
];

const fileTree = [
  { name: "app", depth: 0, folder: true },
  { name: "api/agent", depth: 1, folder: true },
  { name: "route.ts", depth: 2, active: true },
  { name: "page.tsx", depth: 1 },
  { name: "lib", depth: 0, folder: true },
  { name: "rag.ts", depth: 1 },
  { name: "schema.ts", depth: 1 },
  { name: "tests", depth: 0, folder: true },
  { name: ".cursor/rules", depth: 0 },
];

function renderTokens(tokens: CodeToken[]) {
  return tokens.map(([text, kind], i) => (
    <span key={i} className={kind ? styles[`tok_${kind}`] : undefined}>{text}</span>
  ));
}

function IdeWindow({ isStatic = false }: { isStatic?: boolean }) {
  return (
    <div className={`${styles.ide} ${isStatic ? styles.ideStatic : ""}`} aria-label="A code editor building and deploying an AI API route">
      <div className={styles.ideTitleBar}>
        <span className={styles.ideDots} aria-hidden="true"><i /><i /><i /></span>
        <span className={`${styles.ideTab} ${styles.ideTabActive}`}>route.ts</span>
        <span className={styles.ideTab}>schema.ts</span>
        <span className={styles.ideTab}>agent.config.json</span>
        <span className={styles.ideBranch}>● main</span>
      </div>
      <div className={styles.ideBody}>
        <ul className={styles.ideTree} aria-hidden="true">
          {fileTree.map((f) => (
            <li
              key={f.name}
              className={f.active ? styles.ideTreeActive : undefined}
              style={{ paddingLeft: 14 + f.depth * 14 }}
            >
              <span className={styles.ideTreeIcon}>{f.folder ? "▸" : "·"}</span>
              {f.name}
            </li>
          ))}
        </ul>
        <pre className={styles.ideCode}>
          {codeLines.map((line, i) => (
            <span key={i} className={styles.codeRow}>
              <span className={styles.codeNum}>{i + 1}</span>
              <span className={styles.codeLine} style={{ "--i": i } as React.CSSProperties}>
                {line.length ? renderTokens(line) : " "}
              </span>
            </span>
          ))}
          <span className={styles.codeCaret} aria-hidden="true" />
        </pre>
        <div className={styles.ideTerminal}>
          <span className={styles.ideTerminalLabel}>TERMINAL</span>
          {terminalLines.map((line, i) => (
            <span key={i} className={styles.termLine} style={{ "--t": i } as React.CSSProperties}>
              {renderTokens(line)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}


export default function TechSchoolHub() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const cardWideRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const overlayVideoRef = useRef<HTMLDivElement>(null);
  const overlayContentRef = useRef<HTMLDivElement>(null);
  const overlayIdeRef = useRef<HTMLDivElement>(null);
  const techSchoolIntroRef = useRef<HTMLElement>(null);
  const disciplinesSectionRef = useRef<HTMLElement>(null);

  const whoSectionRef = useRef<HTMLElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [activeProfile, setActiveProfile] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const workSectionRef = useRef<HTMLElement>(null);
  const practitionersSectionRef = useRef<HTMLElement>(null);
  const faqSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const goToPrograms = () => {
      if (!disciplinesSectionRef.current) return;
      const headerOffset = 120;
      const target = window.scrollY + disciplinesSectionRef.current.getBoundingClientRect().top - headerOffset;
      const handledBySmoothScroll = !window.dispatchEvent(new CustomEvent<number>("idea-scroll-to", { detail: target, cancelable: true }));
      if (!handledBySmoothScroll) window.scrollTo({ top: target, behavior: "smooth" });
    };

    window.addEventListener("tech-scroll-to-programs", goToPrograms);
    const initialTimer = window.location.hash === "#programs"
      ? window.setTimeout(goToPrograms, 250)
      : undefined;

    return () => {
      window.removeEventListener("tech-scroll-to-programs", goToPrograms);
      if (initialTimer !== undefined) window.clearTimeout(initialTimer);
    };
  }, []);

  useGSAP(() => {
    const updateInitialPosition = () => {
      if (!cardWideRef.current || !overlayVideoRef.current || !overlayRef.current) return;
      const cardRect = cardWideRef.current.getBoundingClientRect();
      const overlayRect = overlayRef.current.getBoundingClientRect();

      // Use offset dimensions to avoid skew bounding box distortion
      const width = cardWideRef.current.offsetWidth;
      const height = cardWideRef.current.offsetHeight;

      // Calculate center to ensure perfect placement regardless of CSS transforms
      const cardCenterX = cardRect.left + cardRect.width / 2;
      const cardCenterY = cardRect.top + cardRect.height / 2;

      const leftOffset = cardCenterX - overlayRect.left - width / 2;
      const topOffset = cardCenterY - overlayRect.top - height / 2;

      gsap.set(overlayVideoRef.current, {
        width: width,
        height: height,
        x: leftOffset,
        y: topOffset,
        skewY: 0,
        borderRadius: window.innerWidth <= 800 ? 14 : 22,
      });
    };

    updateInitialPosition();
    const initTimer = setTimeout(updateInitialPosition, 60);

    // Hook into ScrollTrigger refresh so invalidation works correctly
    ScrollTrigger.addEventListener("refreshInit", updateInitialPosition);

    const isMobile = window.innerWidth <= 800;

    const tl = gsap.timeline({
      scrollTrigger: {
        id: "tech-video-stack",
        trigger: containerRef.current,
        start: "top top",
        end: isMobile ? "+=110%" : "+=130%",
        scrub: isMobile ? 0.35 : true,
        pin: true,
        invalidateOnRefresh: true,
      }
    });


    // Make the overlay visible and fade out the original card
    // Swap the hero editor for the overlay just after scrolling starts, so the
    // decorations around the editor stay visible while the page is at rest.
    tl.set(cardWideRef.current, { opacity: 0 }, 0.01);
    tl.set(overlayRef.current, { opacity: 1, pointerEvents: "auto" }, 0.01);

    // Fade the static editor snapshot inside the overlay so it dissolves into the photo
    tl.to(overlayIdeRef.current, { autoAlpha: 0, duration: 0.45, ease: "power1.out" }, 0.1);

    // Fade out elements in the hero
    tl.to('.heroFadeOut', { autoAlpha: 0, y: -20, duration: 0.5 }, 0);

    // Enlarge the video to fill the hero container
    tl.to(overlayVideoRef.current, {
      width: "100%",
      height: "100%",
      x: 0,
      y: 0,
      skewY: 0,
      borderRadius: "32px",
      duration: 1,
      ease: "power2.inOut"
    }, 0);

    // Fade in the new content
    tl.fromTo(overlayContentRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.5 },
      0.5
    );

    // Hold on the card so the user can read it before the pin releases
    tl.to({}, { duration: 0.5 }, 1.0);

    return () => ScrollTrigger.removeEventListener("refreshInit", updateInitialPosition);
  }, { scope: containerRef });

  useGSAP(() => {
    const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    items.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          delay: Number(el.dataset.reveal || 0) * 0.08,
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
        }
      );
    });
  }, { scope: sectionsRef });


  useEffect(() => {
    const updateGridOffsets = () => {
      const sections = [heroRef, techSchoolIntroRef, disciplinesSectionRef, whoSectionRef, workSectionRef, practitionersSectionRef, faqSectionRef];
      sections.forEach(ref => {
        if (ref.current) {
          ref.current.style.setProperty('--section-offset-y', `${ref.current.offsetTop}px`);
        }
      });
    };

    // Run on mount, resize, and ScrollTrigger refresh
    updateGridOffsets();
    window.addEventListener('resize', updateGridOffsets);
    ScrollTrigger.addEventListener('refresh', updateGridOffsets);
    return () => {
      window.removeEventListener('resize', updateGridOffsets);
      ScrollTrigger.removeEventListener('refresh', updateGridOffsets);
    };
  }, []);


  return (
    <Shell headerOverlay showAnnouncement={false}>
      <div className={styles.page} data-header-theme="dark">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.gridColumns} aria-hidden="true" />
        <div className={styles.gridRows} aria-hidden="true" />
        <div ref={containerRef} style={{ position: "relative", overflow: "hidden" }}>
          <section className={`${styles.hero} ${styles.consoleHero}`} ref={heroRef} data-header-theme="dark">
            <div className={`${styles.consoleGlow} heroFadeOut`} aria-hidden="true" />
            <div className={`container ${styles.consoleInner}`}>
              <div className={`${styles.consoleCopy} heroFadeOut`}>
                <span className={styles.consoleStatus}>
                  <span className={styles.consoleStatusDot} aria-hidden="true" />
                  Tech School &middot; 1-Day Live Build
                </span>
                <h1 className={styles.consoleHeadline}>
                  <span className={styles.headlineTop}>Master AI Engineering</span>{" "}
                  <span className={styles.headlineAccent}>on Real Production Builds.</span>
                </h1>
                <p className={styles.consoleIntro}>
                  <TextAnimation divideBy="word" delay={0.35}>
                    For people who want to design, build and ship real software with agentic IDEs, full-stack frameworks and AI.
                  </TextAnimation>
                </p>
              </div>

              <div className={styles.consoleStage}>
                <span className={`${styles.consoleChip} ${styles.chipA} heroFadeOut`}>Next.js</span>
                <span className={`${styles.consoleChip} ${styles.chipB} heroFadeOut`}>Agentic IDE</span>
                <span className={`${styles.consoleChip} ${styles.chipC} heroFadeOut`}>RAG Pipelines</span>
                <span className={`${styles.consoleChip} ${styles.chipD} heroFadeOut`}>Cloud Deploy</span>
                <span className={`${styles.consoleSticker} ${styles.stickerLeft} heroFadeOut`} aria-hidden="true">
                  <Image src={iconBrackets} alt="" width={84} height={84} />
                </span>
                <span className={`${styles.consoleSticker} ${styles.stickerRight} heroFadeOut`} aria-hidden="true">
                  <Image src={iconNodes} alt="" width={72} height={72} />
                </span>
                <span className={`${styles.consoleTag} heroFadeOut`}>LIVE BUILD</span>

                <div className={styles.ideFrame} ref={cardWideRef}>
                  <IdeWindow />
                </div>
              </div>
            </div>
          </section>

          {/* Absolute Overlay for Second Section Animation */}
          <div className={styles.absoluteOverlay} ref={overlayRef}>
            <div className={styles.overlayVideo} ref={overlayVideoRef}>
              <Image src="/images/homepagnew/teechschool.png" alt="" fill sizes="100vw" />
              <div className={styles.overlayIde} ref={overlayIdeRef} aria-hidden="true">
                <IdeWindow isStatic />
              </div>
              <div className={styles.overlayContent} ref={overlayContentRef}>
                <p className={styles.overlayLabel}>1-DAY LIVE BUILD WORKSHOP</p>
                <h2>Stop Vibe Coding. Start Engineering.</h2>
                <div className={styles.overlayActions}>
                  <Link href={WORKSHOP_HREF} className={styles.btnPrimary}>Explore Workshop</Link>
                  <button
                    type="button"
                    className={styles.btnSecondary}
                    onClick={() => window.dispatchEvent(new Event("open-home-form"))}
                  >
                    Apply Now <b>→</b>
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div ref={sectionsRef}>
        {/* WHY: commit-log timeline */}
        <section className={t.whySection} ref={techSchoolIntroRef} data-header-theme="light" aria-label="Why Tech School">
          <div className={`container ${t.whyInner}`}>
            <div className={t.whyHead}>
              <span className={t.monoLabel}>git log --oneline why-tech-school</span>
              <h2 className={t.whyHeading}>
                <TextAnimation divideBy="word" delay={0.08}>
                  Ship real production code, Not toy tutorials.
                </TextAnimation>
              </h2>
              <p className={t.whyLede}>
                Four commitments that shape every Tech School session, from the first spec to the final deploy.
              </p>
              <div className={t.whyFoundation}>
                <span className={t.whyFoundationLabel}>Built on the IDEA Foundation</span>
                <span className={t.whyFoundationPillars}>
                  <span><b>I</b>ntelligence</span>
                  <span><b>D</b>esign</span>
                  <span><b>E</b>ntrepreneurship</span>
                  <span><b>A</b>rtistry</span>
                </span>
              </div>
            </div>

            <ol className={t.commitList}>
              {engineeringAdvantages.map((item, index) => (
                <li className={t.commit} key={item.index} data-reveal={index}>
                  <span className={t.commitNode} aria-hidden="true" />
                  <div className={t.commitMeta}>
                    <span className={t.commitHash}>{commitHashes[index]}</span>
                    <span className={t.commitBranch}>{item.tag}</span>
                  </div>
                  <div className={t.commitBody}>
                    <h3 className={t.commitTitle}>{item.title.replace("\n", " ")}</h3>
                    <p className={t.commitDesc}>{item.description}</p>
                    <span className={t.commitDiff}>+ {item.highlight}</span>
                  </div>
                  <span className={t.commitIcon} aria-hidden="true">
                    <Image src={item.icon} alt="" width={44} height={44} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* STACK: two-way marquee */}
        <section className={t.stackSection} id="programs" ref={disciplinesSectionRef} data-header-theme="dark">
          <div className={t.stackRows} aria-hidden="true">
            {[0, 1].map((row) => (
              <div className={`${t.stackRow} ${row === 1 ? t.stackRowReverse : ""}`} key={row}>
                {[0, 1].map((copy) => (
                  <div className={t.stackTrack} key={copy}>
                    {stackWords.map((word, i) => (
                      <span className={t.stackItem} key={`${copy}-${i}`}>
                        <span className={(i + row) % 2 === 0 ? t.stackWordSolid : t.stackWordOutline}>{word.label}</span>
                        <Image src={word.icon} alt="" width={64} height={64} className={t.stackIcon} />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className={`container ${t.stackFooter}`} data-reveal="0">
            <p className={t.stackTagline}>
              Four disciplines. <span>One production mindset.</span>
            </p>
            <Link href={WORKSHOP_HREF} className={t.stackCta}>
              Explore Workshop <ArrowRight size={18} strokeWidth={2.4} />
            </Link>
          </div>
        </section>

        {/* WHO: profile switcher */}
        <section className={t.whoSection} ref={whoSectionRef} data-header-theme="dark">
          <div className={styles.heroGrid} aria-hidden="true" />
          <div className={styles.gridColumns} aria-hidden="true" />
          <div className={styles.gridRows} aria-hidden="true" />
          <div className={`container ${t.whoInner}`}>
            <h2 className={t.whoHeading} data-reveal="0">
              Different starting points. <span>One shared stack.</span>
            </h2>

            <div className={t.whoSwitcher} data-reveal="1">
              <div className={t.whoTabs} role="tablist" aria-label="Who Tech School is for">
                {whoIsItFor.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`profile-tab-${i}`}
                    aria-selected={activeProfile === i}
                    aria-controls="profile-panel"
                    className={`${t.whoTab} ${activeProfile === i ? t.whoTabActive : ""}`}
                    onClick={() => setActiveProfile(i)}
                  >
                    <span className={t.whoTabCmd}>--profile</span>
                    <span className={t.whoTabTitle}>{item.title}</span>
                    <span className={t.whoTabIndex}>0{i + 1}</span>
                  </button>
                ))}
              </div>

              <div className={t.whoPanel} id="profile-panel" role="tabpanel" aria-labelledby={`profile-tab-${activeProfile}`}>
                <div className={t.whoPanelMedia}>
                  {whoIsItFor.map((item, i) => (
                    <Image
                      key={item.id}
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 900px) 100vw, 640px"
                      className={`${t.whoPanelImage} ${activeProfile === i ? t.whoPanelImageActive : ""}`}
                      style={{ objectPosition: item.imagePosition }}
                    />
                  ))}
                </div>
                <div className={t.whoPanelBody}>
                  <span className={t.monoLabel}>you will learn</span>
                  <ul className={t.whoTopics}>
                    {whoIsItFor[activeProfile].topics.map((topic) => (
                      <li key={topic}>
                        <span className={t.whoTopicCheck} aria-hidden="true">✓</span>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className={t.whoStrip}>
              <span>Senior Engineers</span>
              <span>Real Production Stack</span>
              <span>Live Code Reviews</span>
              <span>No Theory Slides</span>
            </div>
          </div>
        </section>

        {/* WORK: photo bento */}
        <section className={t.workSection} ref={workSectionRef} data-header-theme="dark">
          <div className={`container ${t.workInner}`}>
            <div className={t.workHead} data-reveal="0">
              <h2 className={t.workHeading}>
                See the process in <span>the final deploy.</span>
              </h2>
              <p className={t.workLede}>
                Apps, agents, pipelines and AI products built hands-on across Tech School workshops.
              </p>
            </div>

            <div className={t.bento}>
              {techSchoolWorkImages.map((img, i) => (
                <figure className={`${t.bentoItem} ${t[`bento${i}`]}`} key={img.src} data-reveal={i}>
                  <Image src={img.src} alt={img.alt} fill sizes="(max-width: 800px) 100vw, 50vw" className={t.bentoImage} />
                  <figcaption className={t.bentoCaption}>
                    <span className={t.bentoStatus}>build/0{i + 1} ✓</span>
                    <span className={t.bentoTitle}>{img.title}</span>
                  </figcaption>
                </figure>
              ))}
              <div className={`${t.bentoItem} ${t.bentoStat}`} data-reveal="4">
                <span className={t.bentoStatNum}>1 day</span>
                <span className={t.bentoStatLabel}>from empty repo to a live AI SaaS in production</span>
              </div>
            </div>
          </div>
        </section>

        {/* MENTORS: team roster */}
        <section className={t.teamSection} ref={practitionersSectionRef} data-header-theme="light">
          <div className={`container ${t.teamInner}`}>
            <div className={t.teamHead} data-reveal="0">
              <h2 className={t.teamHeading}>Engineers in the room.</h2>
              <p className={t.teamLede}>
                Learn with people who architect, build and ship production software and AI products every day.
              </p>
            </div>

            <ul className={t.roster}>
              {practitioners.map((person, i) => (
                <li className={t.rosterRow} key={person.name} data-reveal={i}>
                  <span className={t.rosterIndex}>0{i + 1}</span>
                  <span className={t.rosterAvatar}>
                    <Image src={person.image} alt={person.name} fill sizes="120px" className={t.rosterImage} />
                  </span>
                  <span className={t.rosterName}>{person.name}</span>
                  <span className={t.rosterRole}>{person.role}</span>
                  <span className={t.rosterTag}>{person.tag}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ: terminal prompts */}
        <section className={t.faqSection} ref={faqSectionRef} data-section="faq" data-header-theme="dark">
          <div className={`container ${t.faqInner}`}>
            <aside className={t.faqAside} data-reveal="0">
              <h2 className={t.faqHeading}>Frequently Asked Questions</h2>
              <div className={t.faqPhoto}>
                <Image src="/images/DSC00041.webp" alt="Tech School mentor in the studio" fill sizes="(max-width: 900px) 100vw, 420px" />
              </div>
              <div className={t.faqContact}>
                <p>Didn&apos;t find the answer you were looking for?</p>
                <a href="mailto:hello@ideaschool.pro">Send us a mail ↗</a>
              </div>
            </aside>

            <div className={t.faqTerminal} data-reveal="1">
              <div className={t.faqTerminalBar}>
                <span className={styles.ideDots} aria-hidden="true"><i /><i /><i /></span>
                <span>tech-school — faq</span>
              </div>
              <ul className={t.faqList}>
                {faqs.map((item, i) => {
                  const open = openFaq === i;
                  return (
                    <li key={item.q} className={`${t.faqItem} ${open ? t.faqItemOpen : ""}`}>
                      <button
                        type="button"
                        className={t.faqQuestion}
                        aria-expanded={open}
                        aria-controls={`faq-answer-${i}`}
                        onClick={() => setOpenFaq(open ? null : i)}
                      >
                        <span className={t.faqPrompt}>$</span>
                        <span className={t.faqQText}>{item.q}</span>
                        <span className={t.faqToggle} aria-hidden="true">{open ? "−" : "+"}</span>
                      </button>
                      <div className={t.faqAnswer} id={`faq-answer-${i}`} hidden={!open}>
                        <span className={t.faqArrow} aria-hidden="true">→</span>
                        {item.a}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA: command line */}
        <section className={t.ctaSection} data-header-theme="dark">
          <div className={`container ${t.ctaInner}`}>
            <h2 className={t.ctaHeading} data-reveal="0">
              Your best build <span>is still ahead.</span>
            </h2>
            <button
              type="button"
              className={t.ctaCommand}
              onClick={() => window.dispatchEvent(new Event("open-home-form"))}
              data-reveal="1"
            >
              <span className={t.ctaPrompt}>~/ideaschool $</span>
              <span className={t.ctaText}>apply --school tech</span>
              <span className={t.ctaCaret} aria-hidden="true" />
              <span className={t.ctaEnter}>Start your application ↵</span>
            </button>
          </div>
        </section>
        </div>
      </div>
    </Shell>
  );
}
