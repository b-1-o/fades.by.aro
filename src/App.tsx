import { useEffect, useState } from "react";
import type { PointerEvent } from "react";

const PHONE_DISPLAY = "(747) 216-9444";
const PHONE_LINK = "tel:+17472169444";
const INSTAGRAM_URL = "https://www.instagram.com/fades.by.aro/";
const BOOKING_URL = "https://booksy.com/en-us/1305594_oldcut_barber-shop_134655_los-angeles";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=12911+Sherman+Way%2C+North+Hollywood%2C+CA+91605";

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true" className="arrow-icon">
      {diagonal ? <path d="M4 14 14 4M5 4h9v9" /> : <path d="M2.5 9h12m-5-5 5 5-5 5" />}
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle className="instagram-dot" cx="17.5" cy="6.8" r="1" />
    </svg>
  );
}

function Mark() {
  return <span className="brand-mark" aria-hidden="true"><span>A</span><i /></span>;
}

const services = [
  { number: "01", name: "The haircut", description: "A clean, tailored cut with a finish that fits you.", duration: "40 MIN", price: "$40" },
  { number: "02", name: "Haircut + beard", description: "The full reset. Sharp cut, shaped beard, clean lines.", duration: "60 MIN", price: "$60" },
];

const craftNotes = [
  { number: "01", title: "The consultation", text: "We start with your style, your routine and the look you're after." },
  { number: "02", title: "The details", text: "Balanced shape, clean edges and a fade that blends properly." },
  { number: "03", title: "The finish", text: "A final check from every angle before you leave the chair." },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const handleHeroPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", (-y * 5) + "deg");
    event.currentTarget.style.setProperty("--tilt-y", (x * 7) + "deg");
  };
  const resetHeroPointer = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div className="site-shell">
      <div className="announcement">
        <span className="announcement-dot" />
        NORTH HOLLYWOOD, CALIFORNIA
        <span className="announcement-divider">/</span>
        THE CHAIR IS WAITING
        <a href={PHONE_LINK}>CALL ARO <ArrowIcon diagonal /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Aro the Barber home" onClick={closeMenu}>
          <Mark />
          <span className="brand-copy"><strong>ARO</strong><small>THE BARBER</small></span>
        </a>
        <button
          className={"menu-toggle" + (menuOpen ? " is-open" : "")}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav className={"main-nav" + (menuOpen ? " is-open" : "")} aria-label="Main navigation">
          <a href="#craft" onClick={closeMenu}>THE CRAFT</a>
          <a href="#services" onClick={closeMenu}>SERVICES</a>
          <a href="#work" onClick={closeMenu}>THE WORK</a>
          <a href="#location" onClick={closeMenu}>LOCATION</a>
          <a className="nav-book" href={BOOKING_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>
            BOOK ARO <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow" data-reveal><span className="eyebrow-line" />25 YEARS BEHIND THE CHAIR</div>
            <h1 data-reveal>THE ART<br />OF THE <em>FADE.</em></h1>
            <p className="hero-intro" data-reveal>
              Not just a haircut. A sharper version of you.
              Precision cuts, clean blends and the kind of detail
              you notice long after you leave the chair.
            </p>
            <div className="hero-actions" data-reveal>
              <a className="button button-primary" href={BOOKING_URL} target="_blank" rel="noreferrer">BOOK YOUR CUT <ArrowIcon /></a>
              <a className="text-link" href="#work">SEE THE WORK <span>↓</span></a>
            </div>
            <div className="hero-footnote" data-reveal>
              <span className="footnote-index">01 / 03</span><span>ARO THE BARBER</span>
              <span className="footnote-line" /><span>EST. EXPERIENCE · 25 YEARS</span>
            </div>
          </div>

          <div className="hero-visual-wrap" data-reveal>
            <div className="hero-visual" onPointerMove={handleHeroPointer} onPointerLeave={resetHeroPointer}>
              <div className="hero-image" /><div className="image-shade" />
              <div className="image-topline"><span>THE CRAFT</span><span>NO. 001 — ARO</span></div>
              <div className="image-bottomline"><span>DETAIL IS EVERYTHING.</span><span className="image-index">25<span>+</span></span></div>
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="floating-seal"><span>25 YEARS</span><strong>✳</strong><span>OF PRECISION</span></div>
              <div className="image-caption">EDITORIAL VISUAL · ARO'S REAL CUTS ON INSTAGRAM</div>
            </div>
            <div className="visual-side-note">BUILT ON EXPERIENCE. FINISHED WITH INTENTION.</div>
          </div>

          <div className="hero-background-number" aria-hidden="true">A</div>
          <div className="hero-scroll"><span className="scroll-wheel" />SCROLL TO EXPLORE</div>
        </section>

        <section className="ticker" aria-label="Barbering specialties">
          <div className="ticker-track">
            {[0, 1].map((item) => (
              <div className="ticker-group" key={item} aria-hidden={item === 1}>
                <span>PRECISION FADES</span><i>✳</i><span>CLEAN LINES</span><i>✳</i>
                <span>BEARD WORK</span><i>✳</i><span>BUILT DIFFERENT</span><i>✳</i>
              </div>
            ))}
          </div>
        </section>

        <section className="craft-section section-pad" id="craft">
          <div className="section-kicker" data-reveal><span>01 — THE APPROACH</span><span>EXPERIENCE MEETS DETAIL</span></div>
          <div className="craft-layout">
            <div className="craft-heading" data-reveal>
              <h2>GOOD STYLE<br />IS <em>PERSONAL.</em></h2>
              <p>
                Aro has spent 25 years learning that the best cut is never
                one-size-fits-all. It starts with listening, then comes down
                to patience, control and a steady hand.
              </p>
              <a className="underlined-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">GET TO KNOW THE WORK <ArrowIcon diagonal /></a>
            </div>
            <div className="craft-notes">
              {craftNotes.map((note) => (
                <article className="craft-note" key={note.number} data-reveal>
                  <span className="note-number">{note.number}</span>
                  <div><h3>{note.title}</h3><p>{note.text}</p></div>
                  <span className="note-plus">↗</span>
                </article>
              ))}
            </div>
          </div>
          <div className="years-stamp" data-reveal>
            <span className="stamp-small">A QUARTER CENTURY</span><strong>25</strong>
            <span className="stamp-large">YEARS</span><span className="stamp-small">OF CRAFT & CHARACTER</span>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-kicker" data-reveal><span>02 — THE MENU</span><span>STRAIGHTFORWARD. NO SURPRISES.</span></div>
          <div className="services-heading" data-reveal>
            <div><h2>YOUR CUT.<br /><em>YOUR CALL.</em></h2></div>
            <p>Choose your service, lock in your time and leave the rest to Aro.</p>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <a className="service-row" href={BOOKING_URL} target="_blank" rel="noreferrer" key={service.number} data-reveal>
                <span className="service-number">{service.number}</span>
                <span className="service-main"><strong>{service.name}</strong><small>{service.description}</small></span>
                <span className="service-duration">{service.duration}</span>
                <span className="service-price">{service.price}</span>
                <span className="service-arrow"><ArrowIcon diagonal /></span>
              </a>
            ))}
          </div>
          <div className="service-note" data-reveal>
            <span className="service-note-mark">i</span>
            <p>Prices and availability are shown on Booksy. Select Aro when choosing your barber.</p>
            <a href={BOOKING_URL} target="_blank" rel="noreferrer">VIEW BOOKING <ArrowIcon diagonal /></a>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="section-kicker" data-reveal><span>03 — THE WORK</span><span>STRAIGHT FROM THE CHAIR</span></div>
          <div className="work-layout">
            <div className="work-copy" data-reveal>
              <span className="work-overline"><span /> THE LATEST CUTS</span>
              <h2>LET THE<br /><em>WORK TALK.</em></h2>
              <p>
                Every head is different. Every finish should be intentional.
                Browse Aro's actual client cuts, transformations and recent
                work directly on Instagram.
              </p>
              <a className="button button-light" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                <InstagramIcon /> VIEW ARO'S INSTAGRAM <ArrowIcon diagonal />
              </a>
              <span className="work-handle">@FADES.BY.ARO</span>
            </div>
            <a className="instagram-feature" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Open Aro's Instagram portfolio">
              <div className="instagram-glow" /><div className="instagram-mark"><InstagramIcon /></div>
              <span className="ig-topline">FOLLOW THE CRAFT</span>
              <strong>THE<br />FRESH<br /><em>FINISH.</em></strong>
              <span className="ig-bottomline">@FADES.BY.ARO <ArrowIcon diagonal /></span>
              <div className="ig-orbit ig-orbit-a" /><div className="ig-orbit ig-orbit-b" />
            </a>
          </div>
          <p className="portfolio-note" data-reveal><span className="portfolio-note-dot" />REAL CLIENT WORK IS SHARED ON ARO'S INSTAGRAM PROFILE.</p>
        </section>

        <section className="booking-band">
          <div className="booking-band-inner" data-reveal>
            <div><span className="booking-overline">YOUR NEXT CUT STARTS HERE</span><h2>TAKE A<br /><em>SEAT.</em></h2></div>
            <div className="booking-band-action">
              <p>25 years of experience. One chair. Your next great cut.</p>
              <a className="button button-primary" href={BOOKING_URL} target="_blank" rel="noreferrer">BOOK WITH ARO <ArrowIcon diagonal /></a>
              <a className="booking-call" href={PHONE_LINK}>OR CALL {PHONE_DISPLAY}</a>
            </div>
          </div>
          <div className="booking-band-watermark" aria-hidden="true">ARO</div>
        </section>

        <section className="location-section section-pad" id="location">
          <div className="section-kicker" data-reveal><span>04 — FIND THE CHAIR</span><span>NORTH HOLLYWOOD, CA</span></div>
          <div className="location-layout">
            <div className="location-copy" data-reveal>
              <span className="location-label">COME THROUGH</span>
              <h2>RIGHT<br /><em>THIS WAY.</em></h2>
              <address>OLDCUT<br />12911 Sherman Way<br />North Hollywood, CA 91605</address>
              <a className="underlined-link" href={MAPS_URL} target="_blank" rel="noreferrer">GET DIRECTIONS <ArrowIcon diagonal /></a>
            </div>
            <div className="location-card" data-reveal>
              <div className="map-art" aria-hidden="true">
                <div className="map-grid" /><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" />
                <div className="map-pin"><span /></div>
                <span className="map-label map-label-one">SHERMAN WAY</span>
                <span className="map-label map-label-two">NORTH HOLLYWOOD</span>
                <span className="map-coordinates">34.20° N / 118.40° W</span>
              </div>
              <div className="location-card-footer">
                <span>12911 SHERMAN WAY</span><a href={MAPS_URL} target="_blank" rel="noreferrer">OPEN MAPS <ArrowIcon diagonal /></a>
              </div>
            </div>
          </div>
          <div className="contact-strip">
            <span>READY WHEN YOU ARE.</span>
            <a href={PHONE_LINK}>{PHONE_DISPLAY} <ArrowIcon diagonal /></a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@FADES.BY.ARO <ArrowIcon diagonal /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top"><Mark /><span>ARO<span>THE BARBER</span></span></a>
        <span className="footer-copy">© {new Date().getFullYear()} ARO THE BARBER. ALL RIGHTS RESERVED.</span>
        <a className="back-top" href="#top">BACK TO TOP ↑</a>
      </footer>

      <div className="mobile-book-bar">
        <a href={PHONE_LINK} className="mobile-call" aria-label="Call Aro"><span>CALL</span><strong>ARO</strong></a>
        <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="mobile-book">BOOK YOUR CUT <ArrowIcon diagonal /></a>
      </div>
    </div>
  );
}

export default App;