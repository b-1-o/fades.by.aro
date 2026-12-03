import { useEffect, useRef, useState } from "react";
import ScissorTransition from "./components/ScissorTransition";

const PHONE = "(747) 216-9444";
const PHONE_LINK = "tel:+17472169444";
const INSTAGRAM = "https://www.instagram.com/fades.by.aro/";
const BOOKING = "https://booksy.com/en-us/1305594_oldcut_barber-shop_134655_los-angeles";
const MAPS = "https://www.google.com/maps/search/?api=1&query=12911+Sherman+Way%2C+North+Hollywood%2C+CA+91605";

const photos = {
  hero: "https://images.pexels.com/photos/9992817/pexels-photo-9992817.jpeg?auto=compress&cs=tinysrgb&w=1800",
  scissors: "https://images.pexels.com/photos/7447150/pexels-photo-7447150.jpeg?auto=compress&cs=tinysrgb&w=1500",
  detail: "https://images.pexels.com/photos/10775080/pexels-photo-10775080.jpeg?auto=compress&cs=tinysrgb&w=1500",
  interior: "https://images.pexels.com/photos/7518728/pexels-photo-7518728.jpeg?auto=compress&cs=tinysrgb&w=1500",
  razor: "https://images.pexels.com/photos/7697280/pexels-photo-7697280.jpeg?auto=compress&cs=tinysrgb&w=1500",
};

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className="arrow" viewBox="0 0 20 20" aria-hidden="true">
      {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M2.5 10h14m-5.5-5.5L16.5 10 11 15.5" />}
    </svg>
  );
}

function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="Aro the Barber — home">
      <span className="wordmark-symbol">A<span>.</span></span>
      <span className="wordmark-name">ARO <i>THE BARBER</i></span>
    </a>
  );
}

function PhotoFrame({
  src,
  alt,
  className = "",
  label,
}: {
  src: string;
  alt: string;
  className?: string;
  label?: string;
}) {
  return (
    <figure className={("photo-frame " + className).trim()}>
      <img src={src} alt={alt} loading="lazy" />
      <span className="photo-grain" aria-hidden="true" />
      {label ? <figcaption>{label}</figcaption> : null}
    </figure>
  );
}

const services = [
  { id: "haircut", number: "01", name: "The haircut", detail: "A considered cut. Clean shape, balanced texture, precise finish.", time: "40 MIN", price: "$40" },
  { id: "beard", number: "02", name: "Haircut + beard", detail: "The complete reset. A tailored haircut with a carefully shaped beard.", time: "60 MIN", price: "$60" },
] as const;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<"haircut" | "beard">("haircut");
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reveal = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      reveal.forEach((element) => element.classList.add("is-in"));
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -55px 0px" });
      reveal.forEach((element) => observer.observe(element));
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    const image = document.querySelector<HTMLElement>(".hero-photo img");
    if (!image || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY * 0.12, 90);
        image.style.transform = "translate3d(0," + offset + "px,0) scale(1.08)";
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const moveRail = (direction: -1 | 1) => {
    railRef.current?.scrollBy({ left: direction * 440, behavior: "smooth" });
  };

  const selectedService = services.find((service) => service.id === selected) ?? services[0];

  return (
    <div className="site-shell">
      <div className="topline">
        <span>LOS ANGELES / NORTH HOLLYWOOD</span>
        <span className="topline-center"><i /> BY APPOINTMENT</span>
        <a href={PHONE_LINK}>CALL {PHONE}</a>
      </div>

      <header className="site-header">
        <Wordmark />
        <button
          type="button"
          className={"menu-toggle" + (menuOpen ? " is-open" : "")}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span /><span />
        </button>
        <nav className={"navigation" + (menuOpen ? " is-open" : "")} aria-label="Main navigation">
          <a href="#approach" onClick={closeMenu}>APPROACH</a>
          <a href="#services" onClick={closeMenu}>SERVICES</a>
          <a href="#journal" onClick={closeMenu}>THE CRAFT</a>
          <a href="#visit" onClick={closeMenu}>FIND US</a>
          <a className="nav-appointment" href={BOOKING} target="_blank" rel="noreferrer" onClick={closeMenu}>
            BOOK AN APPOINTMENT <Arrow diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-heading">
            <div className="eyebrow" data-reveal><span className="eyebrow-rule" /> ARO THE BARBER <span className="eyebrow-index">— 01 / 04</span></div>
            <h1 data-reveal>
              THE ART<br />
              OF THE<br />
              <em>FINISH.</em>
            </h1>
            <p className="hero-description" data-reveal>
              Twenty-five years behind the chair.
              A personal approach to the details that make a cut yours.
            </p>
            <div className="hero-links" data-reveal>
              <a className="button button-gold" href={BOOKING} target="_blank" rel="noreferrer">
                RESERVE YOUR CHAIR <Arrow diagonal />
              </a>
              <a className="quiet-link" href="#approach">DISCOVER ARO <span>↓</span></a>
            </div>
            <div className="hero-foot">
              <span>25 YEARS OF CRAFT</span>
              <span className="hero-foot-line" />
              <span>EST. NORTH HOLLYWOOD, CA</span>
            </div>
          </div>

          <div className="hero-visual" data-reveal>
            <div className="hero-photo photo-frame">
              <img src={photos.hero} alt="Close-up editorial photograph of a barber shaping a haircut with clippers" fetchPriority="high" />
              <span className="photo-grain" aria-hidden="true" />
              <div className="hero-photo-overlay" />
              <div className="hero-photo-top">
                <span>THE BARBER'S POINT OF VIEW</span>
                <span>NO. 001</span>
              </div>
              <div className="hero-photo-bottom">
                <span>PRECISION IN EVERY DETAIL</span>
                <span className="photo-coordinate">34° 11' N</span>
              </div>
            </div>
            <div className="hero-side-caption">A PERSONAL STANDARD. NEVER A TEMPLATE.</div>
            <div className="hero-index">01 <i>/</i> 04</div>
          </div>

          <div className="hero-side-vertical">ARO — MASTER BARBER — NORTH HOLLYWOOD</div>
        </section>

        <div className="scissor-break" data-reveal><ScissorTransition /><span>THE CRAFT IS IN THE DETAILS</span></div>

        <section className="approach section-cream" id="approach">
          <div className="section-meta" data-reveal>
            <span>01 — A POINT OF VIEW</span>
            <span>EXPERIENCE / INTENTION / DETAIL</span>
          </div>
          <div className="approach-grid">
            <div className="approach-title" data-reveal>
              <span className="overline">NOT JUST A HAIRCUT</span>
              <h2>Good style<br />is <em>personal.</em></h2>
            </div>
            <div className="approach-copy" data-reveal>
              <p className="approach-lead">
                The best cut doesn't ask for attention.
                It earns it.
              </p>
              <p>
                Aro brings 25 years of experience to every appointment.
                The process is straightforward: understand the person,
                respect the details and make the finish feel effortless.
              </p>
              <a className="ink-link" href={INSTAGRAM} target="_blank" rel="noreferrer">
                GET TO KNOW THE WORK <Arrow diagonal />
              </a>
            </div>
          </div>
          <div className="approach-image-row">
            <PhotoFrame
              src={photos.scissors}
              alt="Editorial close-up of a barber using scissors and comb"
              className="approach-photo"
              label="THE DISCIPLINE OF A PRECISE CUT"
            />
            <div className="experience-note" data-reveal>
              <span className="experience-number">25</span>
              <span className="experience-years">YEARS</span>
              <span className="experience-rule" />
              <p>Built through repetition.<br />Refined through experience.</p>
              <span className="experience-foot">ARO THE BARBER / 2026</span>
            </div>
          </div>
        </section>

        <div className="scissor-break scissor-break-dark" data-reveal><ScissorTransition /><span>THE SERVICE, WITHOUT THE NOISE</span></div>

        <section className="services section-dark" id="services">
          <div className="section-meta" data-reveal>
            <span>02 — THE MENU</span>
            <span>SELECT YOUR SERVICE</span>
          </div>
          <div className="services-intro" data-reveal>
            <div>
              <span className="overline">THE ESSENTIALS</span>
              <h2>Considered<br /><em>from start to finish.</em></h2>
            </div>
            <p>Two focused services. The same attention to detail in every appointment.</p>
          </div>

          <div className="service-layout">
            <div className="service-photo-wrap" data-reveal>
              <PhotoFrame src={photos.detail} alt="Monochrome close-up of a barber refining a fade" className="service-photo" label="THE FINER DETAILS" />
              <span className="service-photo-index">STUDY 02 / FORM & FINISH</span>
            </div>

            <div className="service-selector" data-reveal>
              {services.map((service) => (
                <button
                  type="button"
                  className={"service-option" + (selected === service.id ? " is-selected" : "")}
                  key={service.id}
                  onClick={() => setSelected(service.id)}
                  aria-pressed={selected === service.id}
                >
                  <span className="service-option-number">{service.number}</span>
                  <span className="service-option-main">
                    <strong>{service.name}</strong>
                    <small>{service.detail}</small>
                  </span>
                  <span className="service-option-price">{service.price}</span>
                  <span className="service-option-state">{selected === service.id ? "SELECTED" : "+"}</span>
                </button>
              ))}
              <div className="service-summary">
                <div className="service-summary-meta"><span>YOUR SELECTION</span><span>{selectedService.time}</span></div>
                <div className="service-summary-row">
                  <strong>{selectedService.name}</strong>
                  <span>{selectedService.price}</span>
                </div>
                <a className="button button-gold service-book" href={BOOKING} target="_blank" rel="noreferrer">
                  CONTINUE TO BOOKSY <Arrow diagonal />
                </a>
                <p>Choose Aro when confirming your barber on Booksy.</p>
              </div>
              <div className="service-footnote">PRICING SHOWN FROM ARO'S BOOKING LISTING. AVAILABILITY IS CONFIRMED ON BOOKSY.</div>
            </div>
          </div>
        </section>

        <section className="journal section-dark" id="journal">
          <div className="section-meta" data-reveal>
            <span>03 — THE CRAFT</span>
            <span>AN EDITORIAL STUDY</span>
          </div>
          <div className="journal-heading" data-reveal>
            <h2>Look closer.</h2>
            <div className="rail-controls">
              <button type="button" aria-label="Previous photographs" onClick={() => moveRail(-1)}>←</button>
              <button type="button" aria-label="Next photographs" onClick={() => moveRail(1)}>→</button>
            </div>
          </div>
          <div className="journal-rail" ref={railRef}>
            <a className="journal-card journal-card-wide" href={INSTAGRAM} target="_blank" rel="noreferrer">
              <img src={photos.razor} alt="Editorial photograph of a barber's hands working with scissors" loading="lazy" />
              <span className="journal-card-number">01 / TECHNIQUE</span>
              <span className="journal-card-caption">The quiet confidence<br />of a clean finish.</span>
              <span className="journal-card-arrow"><Arrow diagonal /></span>
            </a>
            <a className="journal-card" href={INSTAGRAM} target="_blank" rel="noreferrer">
              <img src={photos.interior} alt="Editorial photograph of a barbershop interior" loading="lazy" />
              <span className="journal-card-number">02 / ATMOSPHERE</span>
              <span className="journal-card-caption">A place to take<br />your time.</span>
              <span className="journal-card-arrow"><Arrow diagonal /></span>
            </a>
            <a className="journal-card" href={INSTAGRAM} target="_blank" rel="noreferrer">
              <img src={photos.detail} alt="Editorial black and white close-up of clipper work" loading="lazy" />
              <span className="journal-card-number">03 / PRECISION</span>
              <span className="journal-card-caption">Every line<br />has a reason.</span>
              <span className="journal-card-arrow"><Arrow diagonal /></span>
            </a>
          </div>
          <div className="journal-disclaimer" data-reveal>
            <span className="journal-disclaimer-line" />
            <p>EDITORIAL PHOTOGRAPHY. ARO'S ACTUAL CLIENT WORK IS AVAILABLE ON HIS INSTAGRAM.</p>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">VIEW @FADES.BY.ARO <Arrow diagonal /></a>
          </div>
        </section>

        <section className="appointment">
          <div className="appointment-bg" />
          <div className="appointment-content" data-reveal>
            <span className="overline">YOUR TIME. YOUR CHAIR.</span>
            <h2>Make room<br />for a <em>better cut.</em></h2>
            <p>25 years of experience. One focused appointment at a time.</p>
            <a className="button button-ivory" href={BOOKING} target="_blank" rel="noreferrer">
              RESERVE YOUR APPOINTMENT <Arrow diagonal />
            </a>
          </div>
          <div className="appointment-side">NORTH HOLLYWOOD / CALIFORNIA</div>
        </section>

        <section className="visit section-cream" id="visit">
          <div className="section-meta" data-reveal>
            <span>04 — FIND ARO</span>
            <span>12911 SHERMAN WAY</span>
          </div>
          <div className="visit-grid">
            <div className="visit-heading" data-reveal>
              <span className="overline">THE ADDRESS</span>
              <h2>Come<br /><em>through.</em></h2>
              <address>
                OLDCUT<br />
                12911 Sherman Way<br />
                North Hollywood, CA 91605
              </address>
              <a className="ink-link" href={MAPS} target="_blank" rel="noreferrer">
                DIRECTIONS TO THE SHOP <Arrow diagonal />
              </a>
            </div>
            <div className="visit-details" data-reveal>
              <div className="visit-photo">
                <img src={photos.interior} alt="Editorial image of a classic barber shop interior" loading="lazy" />
                <span>OLDCUT / NORTH HOLLYWOOD</span>
              </div>
              <div className="visit-contact">
                <span>BOOKINGS & ENQUIRIES</span>
                <a href={PHONE_LINK}>{PHONE} <Arrow diagonal /></a>
                <a href={INSTAGRAM} target="_blank" rel="noreferrer">@FADES.BY.ARO <Arrow diagonal /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <Wordmark />
        <span className="footer-note">PRECISION IS A PRACTICE.</span>
        <span className="footer-copy">© {new Date().getFullYear()} ARO THE BARBER</span>
        <a href="#top" className="back-top">BACK TO TOP ↑</a>
      </footer>

      <div className="mobile-booking">
        <a href={PHONE_LINK} className="mobile-call">CALL ARO</a>
        <a href={BOOKING} target="_blank" rel="noreferrer" className="mobile-book">BOOK AN APPOINTMENT <Arrow diagonal /></a>
      </div>
    </div>
  );
}

export default App;
