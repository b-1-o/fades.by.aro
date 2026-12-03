import { useState } from "react";
import ScrollOrchestrator from "./components/ScrollOrchestrator";
import CardSwap, { type CardSwapItem } from "./components/CardSwap";
import SpotlightCard from "./components/SpotlightCard";
import FluxLines from "./components/FluxLines";

const PHONE = "(747) 216-9444";
const PHONE_LINK = "tel:+17472169444";
const INSTAGRAM = "https://www.instagram.com/fades.by.aro/";
const BOOKING = "https://booksy.com/en-us/1305594_oldcut_barber-shop_134655_los-angeles";
const MAPS = "https://www.google.com/maps/search/?api=1&query=12911+Sherman+Way%2C+North+Hollywood%2C+CA+91605";

const photos = {
  hero: "https://images.pexels.com/photos/9992817/pexels-photo-9992817.jpeg?auto=compress&cs=tinysrgb&w=1200",
  scissors: "https://images.pexels.com/photos/7447150/pexels-photo-7447150.jpeg?auto=compress&cs=tinysrgb&w=1000",
  detail: "https://images.pexels.com/photos/10775080/pexels-photo-10775080.jpeg?auto=compress&cs=tinysrgb&w=1000",
  interior: "https://images.pexels.com/photos/7518728/pexels-photo-7518728.jpeg?auto=compress&cs=tinysrgb&w=1000",
  razor: "https://images.pexels.com/photos/7697280/pexels-photo-7697280.jpeg?auto=compress&cs=tinysrgb&w=1000",
};

const services = [
  {
    id: "haircut",
    number: "01",
    name: "The haircut",
    detail: "A tailored cut, clean shape, balanced texture and a precise finish.",
    time: "40 MIN",
    price: "$40",
  },
  {
    id: "beard",
    number: "02",
    name: "Haircut + beard",
    detail: "The complete reset. A considered haircut with a carefully shaped beard.",
    time: "60 MIN",
    price: "$60",
  },
] as const;

const storyCards: CardSwapItem[] = [
  {
    number: "01",
    kicker: "THE CONSULTATION",
    title: "Start with",
    emphasis: "the person.",
    description: "Every appointment begins with a conversation. The style you want, the way you wear it, the details that make it yours.",
    foot: "LISTEN FIRST / THEN MAKE THE CUT",
    image: photos.scissors,
    alt: "Editorial close-up of a barber using scissors and a comb",
    label: "STUDY 01 / CONSULTATION",
  },
  {
    number: "02",
    kicker: "THE SHAPE",
    title: "Shape with",
    emphasis: "intention.",
    description: "Balanced proportions, controlled blending and a shape that works with you — not against your routine.",
    foot: "FORM / BALANCE / CONTROL",
    image: photos.detail,
    alt: "Editorial close-up of precise clipper work",
    label: "STUDY 02 / FORM & BALANCE",
  },
  {
    number: "03",
    kicker: "THE FINISH",
    title: "Nothing left",
    emphasis: "to chance.",
    description: "Clean edges, considered texture and a final check from every angle. The difference lives in the finish.",
    foot: "THE LAST DETAIL MATTERS",
    image: photos.razor,
    alt: "Editorial photograph of barbering tools arranged for a close finish",
    label: "STUDY 03 / THE FINISH",
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className="arrow" viewBox="0 0 20 20" aria-hidden="true">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M2.5 10h14m-5.5-5.5L16.5 10 11 15.5" />
      )}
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

function SplitText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={"split-text " + className} aria-hidden="true">
      {text}
    </span>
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
      <img src={src} alt={alt} loading="lazy" decoding="async" />
            {label ? <figcaption>{label}</figcaption> : null}
    </figure>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<"haircut" | "beard">("haircut");
  const [storyIndex, setStoryIndex] = useState(0);
  const activeStory = storyCards[storyIndex] ?? storyCards[0];

  const closeMenu = () => setMenuOpen(false);
  const selectedService = services.find((service) => service.id === selected) ?? services[0];

  return (
    <div className="site-shell">
      <ScrollOrchestrator />

      <div className="global-flux-wrap" aria-hidden="true">
        <FluxLines
          className="global-flux-canvas"
          colors={["#cbb27d", "#847451", "#e2d2ad", "#514630"]}
          speed={0.16}
          scale={2}
          turbulence={0.74}
          fluidity={0.14}
          rimWidth={0.16}
          sharpness={2.8}
          shimmer={1.35}
          glow={1.2}
          lineWidth={0.6}
          flowDirection="down"
          mouseInteraction
          mouseStrength={0.62}
          mouseRadius={0.3}
          mouseDampening={0.22}
          clickSwirl
          intro
          transparent
          opacity={0.42}
          dpr={1}
          mixBlendMode="screen"
        />
      </div>

      <div className="ambient-field" aria-hidden="true">
        <span className="ambient-glow ambient-glow-one" />
        <span className="ambient-glow ambient-glow-two" />
        <span className="ambient-glow ambient-glow-three" />
      </div>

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
          <a href="#approach" onClick={closeMenu}>THE APPROACH</a>
          <a href="#services" onClick={closeMenu}>SERVICES</a>
          <a href="#instagram" onClick={closeMenu}>INSTAGRAM</a>
          <a className="nav-appointment" href={BOOKING} target="_blank" rel="noreferrer" onClick={closeMenu}>
            BOOK AN APPOINTMENT <Arrow diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero hero-editorial" id="top">
          <div className="hero-photo-card hero-photo-card-editorial">
            <img
              className="hero-photo-image"
              src={photos.hero}
              alt="Editorial photograph of a barber carefully shaping a haircut with clippers"
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero-photo-shade hero-photo-shade-editorial" />

            <div className="hero-photo-top">
              <span>ARO THE BARBER</span>
              <span>NORTH HOLLYWOOD / CALIFORNIA</span>
            </div>

            <div className="hero-card-content">
              <div className="eyebrow hero-kicker">
                <span className="eyebrow-rule" />
                ARO THE BARBER
                <span className="eyebrow-index">— BY APPOINTMENT</span>
              </div>

              <h1 className="hero-title" aria-label="The art of the fade.">
                <span className="hero-title-line"><SplitText text="THE ART" /></span>
                <span className="hero-title-line"><SplitText text="OF THE" /></span>
                <span className="hero-title-line hero-title-accent"><SplitText text="FADE." /></span>
              </h1>

              <p className="hero-description">
                Twenty-five years behind the chair.
                A personal approach to the details that make a cut yours.
              </p>

              <div className="hero-actions">
                <a className="button button-gold" href={BOOKING} target="_blank" rel="noreferrer">
                  RESERVE YOUR CHAIR <Arrow diagonal />
                </a>
                <a className="quiet-link" href="#approach">
                  DISCOVER THE CRAFT <span>↓</span>
                </a>
              </div>
            </div>

            <div className="hero-photo-bottom">
              <span>PRECISION IN EVERY DETAIL</span>
              <span>25 YEARS OF CRAFT</span>
            </div>
          </div>

        </section>

        <section className="ticker" aria-label="Barbering specialties">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <div className="ticker-group" key={copy} aria-hidden={copy === 1}>
                <span>PRECISION FADES</span><i />
                <span>CLEAN LINES</span><i />
                <span>BEARD WORK</span><i />
                <span>25 YEARS OF CRAFT</span><i />
                <span>BUILT ON EXPERIENCE</span><i />
              </div>
            ))}
          </div>
        </section>

        <section className="story-section" id="approach">
          <div className="story-pin story-pin-swap">
            <div className="story-header">
              <div>
                <span className="section-index">01 / THE APPROACH</span>
                <h2>THE CRAFT IS IN THE DETAILS<span>.</span></h2>
              </div>
              <div className="story-scroll-note">
                <span>THREE STEPS. ONE PERSONAL CUT.</span>
                <span className="story-scroll-arrow">↓</span>
              </div>
            </div>

            <div className="story-stage story-stage-swap">
              <div className="story-current-copy" data-reveal>
                <div className="story-current-meta">
                  <span>{activeStory.number} — {activeStory.kicker}</span>
                  <span>ARO / PROCESS</span>
                </div>
                <h3>{activeStory.title}<br /><em>{activeStory.emphasis}</em></h3>
                <p>{activeStory.description}</p>
                <span className="story-panel-foot">{activeStory.foot}</span>

                <div className="story-switcher" aria-label="Choose a step in the process">
                  {storyCards.map((card, index) => (
                    <button
                      className={"story-step" + (storyIndex === index ? " is-active" : "")}
                      type="button"
                      key={card.number}
                      onClick={() => setStoryIndex(index)}
                      aria-label={`Show step ${card.number}: ${card.kicker}`}
                      aria-pressed={storyIndex === index}
                    >
                      {card.number}
                    </button>
                  ))}
                  <span className="story-progress-caption">
                    <strong>{activeStory.number}</strong> <i>/ 03</i>
                  </span>
                </div>
                <span className="story-swipe-hint">SELECT A STEP OR MOVE THE FRONT CARD</span>
              </div>

              <div className="story-card-area" data-reveal>
                <CardSwap
                  items={storyCards}
                  activeIndex={storyIndex}
                  onChange={setStoryIndex}
                  delay={6200}
                  autoPlay
                />
                <span className="story-card-note">DRAG TO ROTATE <i>—</i> {activeStory.number} / 03</span>
              </div>
            </div>

            <div className="story-footer">
              <span>25 YEARS OF EXPERIENCE</span>
              <span>ONE APPOINTMENT AT A TIME</span>
            </div>
          </div>
        </section>

        <section className="services section-dark" id="services">
          <div className="section-meta" data-reveal>
            <span>02 — THE MENU</span>
            <span>STRAIGHTFORWARD. NO SURPRISES.</span>
          </div>

          <div className="services-heading" data-reveal>
            <div>
              <span className="overline">THE ESSENTIALS</span>
              <h2>YOUR CUT.<br /><em>YOUR CALL.</em></h2>
            </div>
<a
              className="services-map-link"
              href={MAPS}
              target="_blank"
              rel="noreferrer"
              aria-label="Get directions to Oldcut at 12911 Sherman Way"
            >
              <span className="services-map-preview" aria-hidden="true">
                <svg viewBox="0 0 120 72" fill="none">
                  <path className="map-block" d="M5 7h25v17H5zM43 5h28v15H43zM89 8h25v20H89zM8 49h31v17H8zM52 47h22v19H52zM89 48h24v17H89z" />
                  <path className="map-road" d="M-8 36 127 36M37 -8 37 80M81 -8 81 80" />
                  <path className="map-road map-road-diagonal" d="m-5 66 130-58" />
                  <path className="map-route" d="m-5 66 36-16 28-13 27-12 39-17" />
                  <path className="map-pin" d="M62 9c-8 0-14 6-14 14 0 10 14 26 14 26s14-16 14-26c0-8-6-14-14-14Z" />
                  <circle className="map-pin-center" cx="62" cy="23" r="4" />
                </svg>
              </span>
              <span className="services-map-copy">
                <strong>GET DIRECTIONS</strong>
                <span>12911 Sherman Way</span>
              </span>
              <Arrow diagonal />
            </a>
          </div>

          <div className="services-grid">
            <div className="services-image" data-reveal>
              <PhotoFrame
                src={photos.interior}
                alt="Editorial photograph of a classic barbershop interior"
                className="service-photo"
              />
            </div>

            <div className="service-selector" data-reveal>
              <div className="service-selector-label">
                <span>SELECT YOUR SERVICE</span>
                <span>01 — 02</span>
              </div>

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
                <div className="service-summary-meta">
                  <span>YOUR SELECTION</span>
                  <span>{selectedService.time}</span>
                </div>
                <div className="service-summary-row">
                  <strong>{selectedService.name}</strong>
                  <span>{selectedService.price}</span>
                </div>
                <a className="button button-gold service-book" href={BOOKING} target="_blank" rel="noreferrer">
                  CONTINUE TO BOOKSY <Arrow diagonal />
                </a>
                <p>Choose Aro when confirming your barber on Booksy.</p>
              </div>
              <div className="service-footnote">
                PRICES SHOWN FROM ARO'S BOOKING LISTING. AVAILABILITY IS CONFIRMED ON BOOKSY.
              </div>
            </div>
          </div>
        </section>

        <section className="instagram-section" id="instagram">
          <div className="section-meta" data-reveal>
            <span>03 — THE SOCIAL JOURNAL</span>
            <span>REAL WORK / @FADES.BY.ARO</span>
          </div>

          <div className="instagram-heading" data-reveal>
            <div>
              <span className="overline">BEHIND THE CHAIR / IN REAL TIME</span>
              <h2>The work lives<br /><em>beyond the chair.</em></h2>
            </div>
            <p>Recent cuts and finished looks from behind the chair.</p>
          </div>

          <div className="instagram-showcase">
            <SpotlightCard
              className="instagram-profile-panel"
              theme="dark"
              spotlightColor="rgba(211, 187, 137, 0.58)"
              intensity={0.2}
              spotlightSize={340}
              softness={0.82}
              borderGlow={0.78}
              proximity={110}
              smoothing={0.24}
              flare
            >
              <div className="instagram-profile-panel-content">
                <div className="instagram-card-label">
                  <span>ARO / THE PROFILE</span>
                  <span>01 — 04</span>
                </div>

                <div className="instagram-profile-core">
                  <div className="instagram-avatar-large">A<span>.</span></div>
                  <div className="instagram-profile-copy">
                    <span>RECENT CUTS / CLIENT WORK</span>
                    <h3>@fades.by.aro</h3>
                    <p>See Aro's latest cuts and finished work.</p>
                  </div>
                </div>

                <div className="instagram-profile-prices">
                  <div><span>THE HAIRCUT</span><strong>$40</strong></div>
                  <div><span>HAIRCUT + BEARD</span><strong>$60</strong></div>
                </div>

                <div className="instagram-profile-actions">
                  <a className="button button-gold instagram-profile-follow" href={INSTAGRAM} target="_blank" rel="noreferrer">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" className="instagram-icon-dot" />
                    </svg>
                    OPEN INSTAGRAM <Arrow diagonal />
                  </a>
                  <a className="instagram-profile-booking" href={BOOKING} target="_blank" rel="noreferrer">
                    BOOK ON BOOKSY <Arrow diagonal />
                  </a>
                </div>

              </div>
            </SpotlightCard>

            <div className="instagram-study-grid">
              <SpotlightCard
                className="instagram-study-card instagram-study-card-main"
                theme="dark"
                spotlightColor="rgba(220, 194, 142, 0.62)"
                intensity={0.17}
                spotlightSize={290}
                softness={0.78}
                borderGlow={0.7}
                proximity={95}
                smoothing={0.22}
              >
                <img className="instagram-study-image" src={photos.hero} alt="Editorial reference image of barber clipper work" loading="lazy" decoding="async" />
                <span className="instagram-study-shade" aria-hidden="true" />
                <div className="instagram-study-top"><span>02 / FORM STUDY</span><span>EDITORIAL</span></div>
                <div className="instagram-study-copy">
                  <span>THE FADE</span>
                  <h3>Clean transitions.<br /><em>Confident shape.</em></h3>
                  <p>A closer look at gradient, balance and how a cut frames the face.</p>
                </div>
              </SpotlightCard>

              <SpotlightCard
                className="instagram-study-card"
                theme="dark"
                spotlightColor="rgba(220, 194, 142, 0.55)"
                intensity={0.15}
                spotlightSize={230}
                softness={0.82}
                borderGlow={0.62}
                proximity={85}
                smoothing={0.24}
              >
                <img className="instagram-study-image" src={photos.detail} alt="Editorial reference image of precise fade detailing" loading="lazy" decoding="async" />
                <span className="instagram-study-shade" aria-hidden="true" />
                <div className="instagram-study-top"><span>03 / DETAIL STUDY</span><span>EDITORIAL</span></div>
                <div className="instagram-study-copy">
                  <span>THE SHAPE</span>
                  <h3>Texture with<br /><em>intention.</em></h3>
                  <p>Shape and texture that work with your routine.</p>
                </div>
              </SpotlightCard>

              <SpotlightCard
                className="instagram-study-card"
                theme="dark"
                spotlightColor="rgba(220, 194, 142, 0.55)"
                intensity={0.15}
                spotlightSize={230}
                softness={0.82}
                borderGlow={0.62}
                proximity={85}
                smoothing={0.24}
              >
                <img className="instagram-study-image" src={photos.razor} alt="Editorial reference image of barbering tools and finishing details" loading="lazy" decoding="async" />
                <span className="instagram-study-shade" aria-hidden="true" />
                <div className="instagram-study-top"><span>04 / FINISH STUDY</span><span>EDITORIAL</span></div>
                <div className="instagram-study-copy">
                  <span>THE FINISH</span>
                  <h3>Every edge<br /><em>has a purpose.</em></h3>
                  <p>Clean lines, considered details and a polished finish.</p>
                </div>
              </SpotlightCard>
            </div>
          </div>

        </section>

        <section className="appointment-section" id="booking">
          <div className="appointment-image" aria-hidden="true" />
          <div className="appointment-overlay" aria-hidden="true" />
          <div className="appointment-content">
            <span className="overline">YOUR TIME. YOUR CHAIR.</span>
            <h2>Make room<br />for a <em>better cut.</em></h2>
            <p>25 years of experience. One focused appointment at a time.</p>
            <a className="button button-ivory" href={BOOKING} target="_blank" rel="noreferrer">
              RESERVE YOUR APPOINTMENT <Arrow diagonal />
            </a>
          </div>
          <div className="appointment-side">NORTH HOLLYWOOD / CALIFORNIA</div>
          <div className="appointment-seal" aria-hidden="true">
            <span>ARO THE BARBER</span>
            <strong>25</strong>
            <span>YEARS OF CRAFT</span>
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
