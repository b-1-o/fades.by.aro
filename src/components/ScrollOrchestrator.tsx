import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollOrchestrator() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".site-shell");
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cursor = root.querySelector<HTMLElement>(".cursor-lens");
    const header = root.querySelector<HTMLElement>(".site-header");
    const progressFill = root.querySelector<HTMLElement>(".scroll-progress-fill");
    const progressValue = root.querySelector<HTMLElement>(".scroll-progress-value");

    let disposed = false;
    let scrollFrame = 0;
    let pointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let activeSpotlight: HTMLElement | null = null;
    let activeTilt: HTMLElement | null = null;
    let activeMagnetic: HTMLElement | null = null;

    const updateScrollUI = () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / scrollable));

        if (progressFill) progressFill.style.transform = "scaleX(" + progress + ")";
        if (progressValue) progressValue.textContent = Math.round(progress * 100).toString().padStart(2, "0");
        header?.classList.toggle("is-scrolled", window.scrollY > 24);
      });
    };

    const revealNodes = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const mobilePanels = window.matchMedia("(max-width: 899px)").matches
      ? Array.from(root.querySelectorAll<HTMLElement>("[data-story-panel]"))
      : [];
    const revealTargets = [...revealNodes, ...mobilePanels];

    let revealObserver: IntersectionObserver | null = null;
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      revealTargets.forEach((element) => element.classList.add("is-revealed"));
    } else {
      revealTargets.forEach((element) => element.classList.add("reveal-pending"));
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          revealObserver?.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });
      revealTargets.forEach((element) => revealObserver?.observe(element));
    }

    const pointerMove = (event: PointerEvent) => {
      if (!finePointer || event.pointerType === "touch") return;

      pointerX = event.clientX;
      pointerY = event.clientY;

      const target = event.target instanceof Element ? event.target : null;
      const nextSpotlight = target?.closest<HTMLElement>("[data-spotlight]") ?? null;
      const nextTilt = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      const nextMagnetic = target?.closest<HTMLElement>("[data-magnetic]") ?? null;

      if (activeSpotlight && activeSpotlight !== nextSpotlight) {
        activeSpotlight.style.setProperty("--spot-opacity", "0");
      }
      if (activeTilt && activeTilt !== nextTilt) {
        activeTilt.style.setProperty("--tilt-x", "0deg");
        activeTilt.style.setProperty("--tilt-y", "0deg");
      }
      if (activeMagnetic && activeMagnetic !== nextMagnetic) {
        activeMagnetic.style.setProperty("--mag-x", "0px");
        activeMagnetic.style.setProperty("--mag-y", "0px");
      }

      activeSpotlight = nextSpotlight;
      activeTilt = nextTilt;
      activeMagnetic = nextMagnetic;

      if (activeSpotlight) activeSpotlight.style.setProperty("--spot-opacity", "1");

      if (!pointerFrame) {
        pointerFrame = requestAnimationFrame(() => {
          pointerFrame = 0;

          if (cursor) {
            cursor.style.transform = "translate3d(" + pointerX + "px," + pointerY + "px,0) translate(-50%,-50%)";
            cursor.classList.add("is-visible");
          }

          if (activeSpotlight) {
            const rect = activeSpotlight.getBoundingClientRect();
            activeSpotlight.style.setProperty("--spot-x", (pointerX - rect.left) + "px");
            activeSpotlight.style.setProperty("--spot-y", (pointerY - rect.top) + "px");
          }

          if (activeTilt) {
            const rect = activeTilt.getBoundingClientRect();
            const x = (pointerX - rect.left) / Math.max(1, rect.width) - 0.5;
            const y = (pointerY - rect.top) / Math.max(1, rect.height) - 0.5;
            activeTilt.style.setProperty("--tilt-x", (-y * 3.2).toFixed(2) + "deg");
            activeTilt.style.setProperty("--tilt-y", (x * 3.8).toFixed(2) + "deg");
          }

          if (activeMagnetic) {
            const rect = activeMagnetic.getBoundingClientRect();
            const x = pointerX - rect.left - rect.width / 2;
            const y = pointerY - rect.top - rect.height / 2;
            activeMagnetic.style.setProperty("--mag-x", (x * 0.08).toFixed(1) + "px");
            activeMagnetic.style.setProperty("--mag-y", (y * 0.1).toFixed(1) + "px");
          }
        });
      }
    };

    const pointerOver = (event: PointerEvent) => {
      if (!finePointer || !(event.target instanceof Element)) return;
      const target = event.target;
      const interactive = target.closest("a, button");
      const action = target.closest<HTMLElement>("[data-cursor]");

      if (cursor) {
        cursor.classList.toggle("is-hovering", Boolean(interactive));
        cursor.classList.toggle("is-active", Boolean(action));
        const label = cursor.querySelector("span");
        if (label && action) label.textContent = action.dataset.cursor || "VIEW";
        else if (label) label.textContent = "";
      }
    };

    const pointerOut = (event: PointerEvent) => {
      if (!finePointer || !(event.target instanceof Element)) return;
      const target = event.target;
      const related = event.relatedTarget instanceof Node ? event.relatedTarget : null;

      const action = target.closest<HTMLElement>("[data-cursor]");
      if (action && (!related || !action.contains(related))) {
        cursor?.classList.remove("is-active");
        const label = cursor?.querySelector("span");
        if (label) label.textContent = "";
      }

      const interactive = target.closest("a, button");
      if (interactive && (!related || !interactive.contains(related))) {
        cursor?.classList.remove("is-hovering");
      }

      const spotlight = target.closest<HTMLElement>("[data-spotlight]");
      if (spotlight && (!related || !spotlight.contains(related))) {
        spotlight.style.setProperty("--spot-opacity", "0");
        if (activeSpotlight === spotlight) activeSpotlight = null;
      }

      const tilt = target.closest<HTMLElement>("[data-tilt]");
      if (tilt && (!related || !tilt.contains(related))) {
        tilt.style.setProperty("--tilt-x", "0deg");
        tilt.style.setProperty("--tilt-y", "0deg");
        if (activeTilt === tilt) activeTilt = null;
      }

      const magnetic = target.closest<HTMLElement>("[data-magnetic]");
      if (magnetic && (!related || !magnetic.contains(related))) {
        magnetic.style.setProperty("--mag-x", "0px");
        magnetic.style.setProperty("--mag-y", "0px");
        if (activeMagnetic === magnetic) activeMagnetic = null;
      }
    };

    const pointerLeave = () => {
      cursor?.classList.remove("is-visible", "is-hovering", "is-active");
      activeSpotlight?.style.setProperty("--spot-opacity", "0");
      activeTilt?.style.setProperty("--tilt-x", "0deg");
      activeTilt?.style.setProperty("--tilt-y", "0deg");
      activeMagnetic?.style.setProperty("--mag-x", "0px");
      activeMagnetic?.style.setProperty("--mag-y", "0px");
      activeSpotlight = null;
      activeTilt = null;
      activeMagnetic = null;
    };

    root.addEventListener("scroll", updateScrollUI, { passive: true });
    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    if (finePointer) {
      root.addEventListener("pointermove", pointerMove, { passive: true });
      root.addEventListener("pointerover", pointerOver);
      root.addEventListener("pointerout", pointerOut);
      root.addEventListener("pointerleave", pointerLeave);
    }

    const context = gsap.context(() => {
      if (reducedMotion.matches) return;

      const chars = root.querySelectorAll<HTMLElement>(".hero-title .split-char");
      gsap.set(chars, { yPercent: 112, rotateX: -24, opacity: 0, transformOrigin: "50% 100%" });

      const hero = gsap.timeline({ defaults: { ease: "power4.out" } });
      hero
        .fromTo(".hero-kicker", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.48 }, 0)
        .to(chars, {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.018,
        }, 0.06)
        .fromTo(".hero-description, .hero-actions, .hero-bottom", {
          autoAlpha: 0,
          y: 16,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.54,
          stagger: 0.08,
        }, 0.34)
        .fromTo(".hero-visual", {
          autoAlpha: 0,
          y: 24,
          scale: 0.975,
        }, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
        }, 0.12)
        .fromTo(".hero-scroll-cue", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, 0.62);

      gsap.to(".hero-photo-image", {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.55,
        },
      });

      gsap.to(".appointment-image", {
        yPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: ".appointment-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.65,
        },
      });

      const media = gsap.matchMedia();
      media.add("(min-width: 900px)", () => {
        const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-story-panel]"));
        const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-story-step]"));
        const current = root.querySelector<HTMLElement>(".story-current");
        const fill = root.querySelector<HTMLElement>(".story-progress-fill");
        if (panels.length !== 3) return;

        root.classList.add("story-scenes-ready");
        panels.forEach((panel, index) => panel.setAttribute("aria-hidden", index === 0 ? "false" : "true"));
        gsap.set(panels.slice(1), { autoAlpha: 0, yPercent: 5, scale: 0.99 });

        const story = gsap.timeline({
          scrollTrigger: {
            trigger: ".story-section",
            start: "top top",
            end: "+=165%",
            pin: ".story-pin",
            scrub: 0.72,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const active = Math.min(2, Math.floor(self.progress * 3));
              steps.forEach((step, index) => {
                const isActive = index === active;
                step.classList.toggle("is-active", isActive);
                step.setAttribute("aria-current", isActive ? "step" : "false");
              });
              panels.forEach((panel, index) => panel.setAttribute("aria-hidden", index === active ? "false" : "true"));
              if (current) current.textContent = "0" + (active + 1);
              if (fill) fill.style.transform = "scaleY(" + self.progress + ")";
            },
          },
        });

        story
          .to(panels[0], { autoAlpha: 0, yPercent: -5, scale: 0.99, duration: 1, ease: "none" }, 0.85)
          .to(panels[1], { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1, ease: "none" }, 0.85)
          .to(panels[1], { autoAlpha: 0, yPercent: -5, scale: 0.99, duration: 1, ease: "none" }, 1.7)
          .to(panels[2], { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1, ease: "none" }, 1.7);

        const cleanups: Array<() => void> = [];
        steps.forEach((step, index) => {
          const jump = () => {
            const trigger = story.scrollTrigger;
            if (!trigger) return;
            const offsets = [0.02, 0.39, 0.76];
            window.scrollTo({
              top: trigger.start + (trigger.end - trigger.start) * offsets[index],
              behavior: "smooth",
            });
          };
          step.addEventListener("click", jump);
          cleanups.push(() => step.removeEventListener("click", jump));
        });

        return () => {
          cleanups.forEach((cleanup) => cleanup());
          panels.forEach((panel) => panel.setAttribute("aria-hidden", "false"));
          root.classList.remove("story-scenes-ready");
          story.scrollTrigger?.kill();
          story.kill();
        };
      });

      requestAnimationFrame(() => {
        if (!disposed) ScrollTrigger.refresh();
      });
      document.fonts?.ready.then(() => {
        if (!disposed) ScrollTrigger.refresh();
      });
    }, root);

    return () => {
      disposed = true;
      revealObserver?.disconnect();
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      root.removeEventListener("scroll", updateScrollUI);
      window.removeEventListener("scroll", updateScrollUI);
      if (finePointer) {
        root.removeEventListener("pointermove", pointerMove);
        root.removeEventListener("pointerover", pointerOver);
        root.removeEventListener("pointerout", pointerOut);
        root.removeEventListener("pointerleave", pointerLeave);
      }
      context.revert();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (root.contains(trigger.trigger as Node)) trigger.kill();
      });
      cursor?.classList.remove("is-visible", "is-hovering", "is-active");
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span className="scroll-progress-fill" />
      </div>
      <div className="scroll-progress-label" aria-hidden="true">
        <span>SCROLL</span>
        <strong className="scroll-progress-value">00</strong>
      </div>
      <div className="cursor-lens" aria-hidden="true"><span /></div>
    </>
  );
}
