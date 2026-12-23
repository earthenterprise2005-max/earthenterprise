import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

const pages = [
  { label: "Home", to: "/", end: true },
  { label: "About Us", to: "/about-us" },
  { label: "Land Aggregation", to: "/land-aggregation" },
  { label: "Solar Project Labour & Manpower Supplier", to: "/solar-project-labour-manpower" },
  { label: "Projects / Portfolio", to: "/projects-portfolio" },
  { label: "Contact Us", to: "/contact-us" },
];

const photos = {
  land: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
  solar: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=85",
};

function ArrowIcon({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function BrandMark({ onNavigate }) {
  return (
    <Link
      className="brand"
      to="/"
      aria-label="Earth Enterprise home"
      onClick={() => {
        onNavigate?.();
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }}
    >
      <span className="brand-wordmark">
        <strong>EARTH</strong>
        <span>ENTERPRISE</span>
      </span>
    </Link>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return undefined;
    }

    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    elements.forEach((element) => {
      element.classList.add("reveal-ready");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <BrandMark onNavigate={() => setMenuOpen(false)} />
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {pages.map(({ label, to, end }) => to === "/contact-us" ? (
            <a key={to} className="nav-cta" href="tel:8160599034" onClick={() => setMenuOpen(false)}>
              {label}
              <ArrowIcon diagonal />
            </a>
          ) : (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => (isActive ? "is-active" : "")}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <BrandMark />
        <p>Grounded in opportunity.<br />Built for what&apos;s next.</p>
        <div className="footer-contact-info">
          <a href="tel:8160599034">81605 99034</a>
          <a href="tel:9924499077">99244 99077</a>
          <span>Office hours: 10:00–19:00</span>
        </div>
        <Link className="footer-top" to="/">Back to home <ArrowIcon diagonal /></Link>
      </div>
      <div className="page-width footer-bottom">
        <span>© {new Date().getFullYear()} Earth Enterprise</span>
        <span>Land aggregation · Solar project workforce</span>
        <a href="tel:8160599034">Contact Earth Enterprise</a>
      </div>
    </footer>
  );
}

function PageBanner({ eyebrow, title, description, image }) {
  return (
    <section
      className="page-banner"
      style={{ backgroundImage: `linear-gradient(90deg, rgba(20,33,27,.77), rgba(24,37,31,.32)), url("${image}")` }}
    >
      <div className="page-width page-banner-content" data-reveal>
        <p className="eyebrow eyebrow--light"><span className="eyebrow-line" />{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="page-banner-description">{description}</p>}
      </div>
    </section>
  );
}

function HomePage() {
  const [heroSlide, setHeroSlide] = useState("land");

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setHeroSlide((currentSlide) => currentSlide === "land" ? "solar" : "land");
    }, 8000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <>
      <section className="hero">
        <div className={`hero-image hero-image--land${heroSlide === "land" ? " is-active" : ""}`} aria-hidden="true" />
        <div className={`hero-image hero-image--solar${heroSlide === "solar" ? " is-active" : ""}`} aria-hidden="true" />
        <div className="hero-overlay" />
        <div className="hero-content page-width">
          <div className="hero-message" key={heroSlide}>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-line" />
              {heroSlide === "solar" ? "Solar project workforce" : "Grounded in opportunity"}
            </p>
            {heroSlide === "solar" ? (
              <h1>People powering<br /><span>every project.</span></h1>
            ) : (
              <h1>Land, people<br /><span>&amp; possibility.</span></h1>
            )}
            <p className="hero-copy">
              {heroSlide === "solar"
                ? "Labour and manpower support to help solar projects move forward, from site mobilisation to on-ground coordination."
                : "Earth Enterprise brings landowners, projects and people together to help build what comes next."}
            </p>
            <div className="hero-actions">
              <Link className="button button--light" to={heroSlide === "solar" ? "/solar-project-labour-manpower" : "/land-aggregation"}>
                {heroSlide === "solar" ? "Explore solar workforce" : "Explore our work"} <ArrowIcon />
              </Link>
              <Link className="text-link text-link--light" to="/about-us">
                About Earth Enterprise <ArrowIcon diagonal />
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-note">
          <span className="note-dot" />
          Land aggregation · Solar workforce
        </div>
        <a className="scroll-cue" href="#home-services" aria-label="Scroll to our services">
          <span />
        </a>
      </section>
      <section className="home-services section-space" id="home-services">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />What we do</p>
              <h2>One purpose.<br /><span>Two ways to move forward.</span></h2>
            </div>
            <p className="section-heading-note">
              Our core focus is land aggregation, alongside labour and
              manpower support for solar projects.
            </p>
          </div>
          <div className="home-service-grid">
            <Link className="home-service-card" to="/land-aggregation" data-reveal>
              <img src={photos.land} alt="Open agricultural land" loading="lazy" />
              <span className="home-service-shade" />
              <span className="home-service-content">
                <span>01 / Core business</span>
                <strong>Land Aggregation</strong>
                <span className="home-service-link">Explore the service <ArrowIcon /></span>
              </span>
            </Link>
            <Link className="home-service-card" to="/solar-project-labour-manpower" data-reveal>
              <img src={photos.solar} alt="Solar panels in a field" loading="lazy" />
              <span className="home-service-shade" />
              <span className="home-service-content">
                <span>02 / Project workforce</span>
                <strong>Solar Project Labour &amp; Manpower Supplier</strong>
                <span className="home-service-link">Explore the service <ArrowIcon /></span>
              </span>
            </Link>
          </div>
          <div className="home-about-link">
            <p>Get to know the people and purpose behind Earth Enterprise.</p>
            <Link className="text-link" to="/about-us">About Us <ArrowIcon /></Link>
          </div>
        </div>
      </section>
      <section className="home-story section-space">
        <div className="page-width home-story-grid" data-reveal>
          <div className="home-story-photo">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85"
              alt="Open fields under a wide sky"
              loading="lazy"
            />
            <span>Earth Enterprise · Land &amp; project support</span>
          </div>
          <div className="home-story-copy">
            <p className="eyebrow"><span className="eyebrow-line" />About Earth Enterprise</p>
            <h2>Every good plan<br />starts <span>somewhere.</span></h2>
            <p>
              Sometimes it starts with finding the right land. Sometimes it
              starts with having the right people ready for a project. Earth
              Enterprise works across both—land aggregation as our main
              business, alongside labour and manpower support for solar work.
            </p>
            <p>
              We start by understanding the requirement, then talk through the
              practical details and agree on a clear way forward.
            </p>
            <Link className="text-link" to="/about-us">More about us <ArrowIcon /></Link>
          </div>
        </div>
      </section>
      <section className="home-approach section-space">
        <div className="page-width" data-reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow eyebrow--light"><span className="eyebrow-line" />How we work</p>
              <h2>Clear conversations.<br /><span>Practical next steps.</span></h2>
            </div>
            <p className="section-heading-note">
              Every project has different requirements. We keep the first
              steps focused on understanding the brief and aligning on scope.
            </p>
          </div>
          <div className="home-steps">
            <article data-reveal><span>01</span><h3>Tell us what you need</h3><p>Share the land or workforce requirement, location and timing you have in mind.</p></article>
            <article data-reveal><span>02</span><h3>We understand the brief</h3><p>We discuss the project context and the practical details that shape the scope.</p></article>
            <article data-reveal><span>03</span><h3>Agree on next steps</h3><p>We clarify how Earth Enterprise may support the requirement and what happens next.</p></article>
          </div>
        </div>
      </section>
      <section className="home-portfolio section-space">
        <div className="page-width" data-reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />Projects / Portfolio</p>
              <h2>Work on the ground.<br /><span>Profiles coming soon.</span></h2>
            </div>
            <p className="section-heading-note">
              We&apos;re preparing project profiles with approved details.
              Explore our areas of work in the meantime.
            </p>
          </div>
          <div className="home-project-links">
            <Link to="/land-aggregation"><span>01</span><strong>Land aggregation</strong><ArrowIcon diagonal /></Link>
            <Link to="/solar-project-labour-manpower"><span>02</span><strong>Solar project labour &amp; manpower supplier</strong><ArrowIcon diagonal /></Link>
          </div>
          <div className="home-portfolio-cta">
            <p>Have a land or solar workforce requirement?</p>
            <a className="button button--dark" href="tel:8160599034">Call our team <ArrowIcon /></a>
          </div>
        </div>
      </section>
      <FrequentlyAskedQuestions
        eyebrow="Home FAQs"
        title={<>Common questions<br /><span>about our work.</span></>}
        questions={[
          ["What does Earth Enterprise do?", "Earth Enterprise's main business is land aggregation. The company also supports solar projects with labour work and labour supplier services."],
          ["How do I enquire about land aggregation?", "Call Earth Enterprise at 81605 99034 and share the project purpose, preferred location, approximate land size and timeline if known."],
          ["Can labour suppliers contact Earth Enterprise?", "Yes. Call us at 81605 99034 to discuss your service area and workforce offering."],
        ]}
      />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Earth Enterprise"
        title={<>Grounded in purpose.<br />Focused on progress.</>}
        description="Established in 2005, Earth Enterprise is a Surat-based execution contractor with experience across electrical, civil and solar project work."
        image="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2200&q=90"
      />
      <section className="section-space about-page">
        <div className="page-width about-page-grid" data-reveal>
          <div className="about-page-label">
            <p className="eyebrow"><span className="eyebrow-line" />Who we are</p>
            <span className="intro-stamp" aria-label="Earth Enterprise, rooted in progress">
              <span className="stamp-top">EARTH ENTERPRISE</span>
              <span className="stamp-center">EE</span>
              <span className="stamp-bottom">ROOTED IN PROGRESS</span>
            </span>
          </div>
          <div className="about-page-copy">
            <h2>Good projects need<br /><span>the right foundation.</span></h2>
            <p>
              Established in 2005 and based in Surat, Gujarat, Earth Enterprise
              works with large, medium and small companies, including Indian
              and multinational organisations, across industrial, residential
              and infrastructure projects.
            </p>
            <p>
              Our execution experience includes HT/LT electric-line labour
              contracts, construction and civil work, folding boundary walls,
              security services, and solar project piling and MMS work since
              2019. We also work across land aggregation and solar manpower
              supply.
            </p>
          </div>
        </div>
      </section>
      <section className="process-section section-space">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />Our experience</p>
              <h2>Built across<br /><span>essential projects.</span></h2>
            </div>
            <p className="section-heading-note">
              From electrical line contracts to solar project execution, our
              work spans multiple sectors and locations.
            </p>
          </div>
          <div className="process-grid">
            <article>
              <span>01</span>
              <h3>HT/LT electric-line work</h3>
              <p>Labour contracts with DGVCL in Surat and PGVCL in Rajkot and Junagadh districts.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Civil and construction</h3>
              <p>Contract experience across Surat, Junagadh and INS Goa, including industrial, residential and infrastructure projects.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Solar project execution</h3>
              <p>Piling and MMS work since 2019, including solar projects with Torrent Power and Kosol Energy.</p>
            </article>
            <article>
              <span>04</span>
              <h3>Additional services</h3>
              <p>Construction, folding boundary walls and security services, delivered to project requirements.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="about-principles section-space">
        <div className="page-width principles-grid">
          <article data-reveal>
            <span>01</span>
            <h3>Quality and efficiency</h3>
            <p>Provide effective services, respond to changing needs and keep improving how we work.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Integrity</h3>
            <p>Build transparent client relationships and act with fairness and strong ethics.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Safety first</h3>
            <p>Make safety central to every project and continually work toward zero harm.</p>
          </article>
        </div>
      </section>
      <section className="about-focus section-space">
        <div className="page-width about-focus-grid" data-reveal>
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />Our focus</p>
            <h2>Two connected areas<br /><span>of work.</span></h2>
            <p>
              Land aggregation is the main business of Earth Enterprise.
              Solar project labour and labour supplier services are our
              supporting business.
            </p>
          </div>
          <div className="about-focus-list">
            <Link to="/land-aggregation"><span>01</span><strong>Land Aggregation</strong><ArrowIcon /></Link>
            <Link to="/solar-project-labour-manpower"><span>02</span><strong>Solar Project Labour &amp; Manpower Supplier</strong><ArrowIcon /></Link>
          </div>
        </div>
      </section>
      <FrequentlyAskedQuestions
        eyebrow="About Us FAQs"
        title={<>A little more<br /><span>about the company.</span></>}
        questions={[
          ["What is Earth Enterprise's primary business?", "Land aggregation is Earth Enterprise's main business."],
          ["What other services does the company offer?", "Earth Enterprise also undertakes HT/LT electric-line labour contracts, civil and construction work, folding boundary walls, security services, and solar project piling and MMS work."],
          ["What should I have ready when I call?", "A short description of your requirement, location and expected timeline is a helpful starting point."],
        ]}
      />
    </>
  );
}

function FrequentlyAskedQuestions({ eyebrow = "Frequently asked", title, questions }) {
  return (
    <section className="faq-section section-space">
      <div className="page-width faq-grid" data-reveal>
        <div>
          <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>
          <h2>{title || <>A few helpful<br /><span>things to know.</span></>}</h2>
          <p>Need more information? Call Earth Enterprise at 81605 99034.</p>
        </div>
        <div className="faq-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessAndFaq({ type }) {
  const solar = type === "solar";
  const steps = solar
    ? [
      ["01", "Share project details", "Tell us the project location, work phase and the kind of labour support required."],
      ["02", "Define the requirement", "Discuss roles, expected headcount, timing and any site-specific needs."],
      ["03", "Review supply options", "Talk through supplier availability and the scope that can be supported."],
      ["04", "Coordinate next steps", "Confirm the proposed scope, responsibilities and mobilisation plan."],
    ]
    : [
      ["01", "Share the project brief", "Start with the intended use, preferred location, land size and timing."],
      ["02", "Align on land needs", "Discuss key requirements and the practical criteria for a suitable opportunity."],
      ["03", "Coordinate conversations", "Where agreed, connect the project requirement with relevant land opportunities and owners."],
      ["04", "Plan the next steps", "Review the proposed way forward and identify any specialist checks needed."],
    ];
  const questions = solar
    ? [
      ["What information should I include in a labour enquiry?", "Please include the project location, work type, expected headcount and schedule if known. This helps us understand the requirement."],
      ["Can labour suppliers contact Earth Enterprise?", "Yes. Call us at 81605 99034 to discuss your workforce offering and service area."],
      ["Is manpower available for every location and schedule?", "Availability depends on the project location, role, timing and supplier capacity. These details can be discussed when you enquire."],
    ]
    : [
      ["What should I share in a land requirement?", "A project brief, preferred location or region, approximate land size, intended use and target timeline are useful starting points."],
      ["Does every land aggregation project follow the same process?", "No. Requirements and next steps depend on the location, project scope and landowner discussions."],
      ["Do you provide legal or title certification?", "Any legal, title or technical checks should be clearly agreed within the project scope and completed with appropriately qualified professionals."],
    ];

  return (
    <>
      <section className="process-section section-space">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />A clear starting point</p>
              <h2>From first brief<br /><span>to next steps.</span></h2>
            </div>
            <p className="section-heading-note">
              The detail varies by project. These are the kinds of
              conversations that help define a workable scope.
            </p>
          </div>
          <div className="process-grid">
            {steps.map(([number, heading, body]) => (
              <article key={number} data-reveal>
                <span>{number}</span>
                <h3>{heading}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FrequentlyAskedQuestions
        eyebrow={solar ? "Solar Workforce FAQs" : "Land Aggregation FAQs"}
        title={solar ? <>Questions about<br /><span>solar manpower.</span></> : <>Questions about<br /><span>land aggregation.</span></>}
        questions={questions}
      />
    </>
  );
}

function ServicePage({ type }) {
  const isSolar = type === "solar";
  const photo = isSolar ? photos.solar : photos.land;
  const imageAlt = isSolar ? "Solar panels installed in an open field" : "Open agricultural land stretching into the distance";

  return (
    <>
      <PageBanner
        eyebrow={isSolar ? "Solar project support" : "Our core business"}
        title={isSolar ? <>Solar Project Labour<br />&amp; Manpower Supplier</> : <>Land Aggregation</>}
        description={isSolar
          ? "Manpower supply and labour support for solar project requirements."
          : "Connecting land opportunities with project requirements."}
        image={photo}
      />
      <section className={`detail-section section-space${isSolar ? " detail-section--solar" : ""}`}>
        <div className="page-width detail-grid" data-reveal>
          <div className={`detail-photo ${isSolar ? "detail-photo--solar" : "detail-photo--land"}`}>
            <img src={photo} alt={imageAlt} loading="lazy" />
            <span className="detail-photo-label">{isSolar ? "Solar project workforce" : "Land opportunities"}</span>
          </div>
          <div className="detail-copy">
            <p className="eyebrow"><span className="eyebrow-line" />{isSolar ? "Project workforce" : "Land aggregation"}</p>
            <h2>{isSolar ? <>People power<br /><span>every project.</span></> : <>The right land.<br /><span>A considered approach.</span></>}</h2>
            <p>
              {isSolar
                ? "Earth Enterprise supports solar projects as a manpower supplier, providing labour support based on each project's scope, workforce needs and site requirements."
                : "We work to connect land opportunities with project requirements. From understanding what a project needs to coordinating with landowners, each conversation starts with clarity and care."}
            </p>
            <ul className="detail-list">
              {(isSolar
                ? ["Solar project labour", "Labour supplier coordination", "Workforce enquiries by project scope"]
                : ["Land opportunity coordination", "Landowner and project liaison", "Requirement-led aggregation"]
              ).map((item, index) => (
                <li key={item}><span>0{index + 1}</span>{item}</li>
              ))}
            </ul>
            <a className="button button--dark" href="tel:8160599034">
              {isSolar ? "Call about manpower supply" : "Call about a land requirement"} <ArrowIcon />
            </a>
          </div>
        </div>
      </section>
      <ProcessAndFaq type={type} />
    </>
  );
}

function ProjectsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Projects / Portfolio"
        title={<>Work shaped by<br />real requirements.</>}
        description="Explore the areas Earth Enterprise works across."
        image="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2000&q=85"
      />
      <section className="portfolio-section section-space">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />Our work</p>
              <h2>A growing portfolio,<br /><span>built project by project.</span></h2>
            </div>
            <p className="section-heading-note">
              No project examples have been shared for publication yet.
              This page outlines our business areas; project profiles can
              be added after details are discussed and approved.
            </p>
          </div>
          <div className="portfolio-grid">
            <article className="portfolio-card portfolio-card--land" data-reveal>
              <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85" alt="Open landscape for land aggregation" loading="lazy" />
              <div className="portfolio-shade" />
              <div className="portfolio-card-content">
                <span className="portfolio-category">Land aggregation</span>
                <h3>Land opportunities</h3>
                <span className="portfolio-caption">Service area · project examples to be added</span>
              </div>
              <span className="portfolio-number">01</span>
            </article>
            <article className="portfolio-card portfolio-card--solar">
              <img src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=85" alt="Solar panels beneath a clear sky" loading="lazy" />
              <div className="portfolio-shade" />
              <div className="portfolio-card-content">
                <span className="portfolio-category">Solar project labour &amp; manpower supplier</span>
                <h3>Workforce support</h3>
                <span className="portfolio-caption">Service area · project examples to be added</span>
              </div>
              <span className="portfolio-number">02</span>
            </article>
          </div>
          <div className="portfolio-contact">
            <p>Looking for support on an upcoming project?</p>
            <a className="button button--dark" href="tel:8160599034">Call Us <ArrowIcon /></a>
          </div>
          <div className="portfolio-guide" data-reveal>
            <p className="eyebrow"><span className="eyebrow-line" />What project profiles will include</p>
            <div className="portfolio-guide-grid">
              <article><span>01</span><h3>Project context</h3><p>Location and background, when approved for sharing.</p></article>
              <article><span>02</span><h3>Scope of work</h3><p>The land or workforce requirement involved in the engagement.</p></article>
              <article><span>03</span><h3>Earth Enterprise&apos;s role</h3><p>A clear account of the coordination and support provided.</p></article>
            </div>
          </div>
        </div>
      </section>
      <FrequentlyAskedQuestions
        eyebrow="Portfolio FAQs"
        title={<>Questions about<br /><span>our project portfolio.</span></>}
        questions={[
          ["Are the cards on this page completed project case studies?", "No. They represent Earth Enterprise's areas of work, not completed project claims. Project profiles will be added when approved details are available."],
          ["What will a project profile include?", "Where information is approved for sharing, profiles can describe the project context, location, scope and Earth Enterprise's role."],
          ["Can I ask about a project or share a reference?", "Yes. Use the Contact Us page to discuss a project requirement or ask about relevant project information."],
        ]}
      />
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact Earth Enterprise"
        title={<>Call us<br />to get started.</>}
        description="Speak directly with our team about your land or solar workforce requirement."
        image="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="contact-section section-space">
        <div className="page-width contact-grid" data-reveal>
          <div className="contact-copy">
            <p className="eyebrow"><span className="eyebrow-line" />Speak directly with our team</p>
            <h2>Call us to<br /><span>get started.</span></h2>
            <p>
              Call us to discuss your land or solar workforce needs. Our team
              is available from 10:00–19:00.
            </p>
            <div className="contact-footnote">
              <span className="contact-footnote-mark">EE</span>
              <span>Earth Enterprise<br />Land aggregation · Solar workforce</span>
            </div>
            <div className="contact-details">
              <a className="contact-detail" href="tel:8160599034" aria-label="Call Earth Enterprise at 81605 99034">
                <span>Tap to call</span>
                <strong>81605 99034</strong>
                <ArrowIcon diagonal />
              </a>
              <a className="contact-detail" href="tel:9924499077" aria-label="Call Earth Enterprise at 99244 99077">
                <span>Tap to call</span>
                <strong>99244 99077</strong>
                <ArrowIcon diagonal />
              </a>
              <div className="contact-detail">
                <span>Office hours</span>
                <strong>10:00–19:00</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FrequentlyAskedQuestions
        eyebrow="Contact FAQs"
        title={<>Before you<br /><span>get in touch.</span></>}
        questions={[
          ["What information should I have ready when I call?", "It helps to share the service you need, project location and timing. For land enquiries, include the intended use and approximate area; for manpower, include roles and expected headcount if known."],
          ["Can landowners call about land opportunities?", "Yes. Call us to discuss the location and a short description of the land opportunity."],
          ["Can labour suppliers call us?", "Yes. Call us with your service area and the type of workforce you can provide."],
          ["When can I call?", "Earth Enterprise's office hours are 10:00–19:00."],
        ]}
      />
    </>
  );
}

function NotFoundPage() {
  return (
    <section className="not-found section-space">
      <div className="page-width">
        <p className="eyebrow"><span className="eyebrow-line" />404 — Page not found</p>
        <h1>This page isn&apos;t here.</h1>
        <Link className="button button--dark" to="/">Back to Home <ArrowIcon /></Link>
      </div>
    </section>
  );
}

function SiteLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const currentPage = pages.find((page) => page.to === pathname);
    document.title = currentPage
      ? `${currentPage.label.replace(" / ", " & ")} | Earth Enterprise`
      : "Page not found | Earth Enterprise";
  }, [pathname]);

  return (
    <>
      <ScrollToTop />
      <ScrollReveal />
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/land-aggregation" element={<ServicePage type="land" />} />
          <Route path="/solar-project-labour-manpower" element={<ServicePage type="solar" />} />
          <Route path="/projects-portfolio" element={<ProjectsPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  );
}
