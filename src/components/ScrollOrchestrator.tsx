import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollOrchestrator() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".site-shell");
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lenis = new Lenis({
      anchors: true,
      autoRaf: false,
      duration: 1.05,
      easing: (time: number) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
      smoothWheel: true,
      syncTouch: false,
    });

    const raf = (time: number) => lenis.raf(time * 1000);
    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onLenisScroll);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const cursor = root.querySelector<HTMLElement>(".cursor-lens");
    const cursorX = cursor ? gsap.quickTo(cursor, "x", { duration: 0.22, ease: "power3.out" }) : null;
    const cursorY = cursor ? gsap.quickTo(cursor, "y", { duration: 0.22, ease: "power3.out" }) : null;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-spotlight]") : null;
      if (target) {
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--spot-x", (event.clientX - rect.left) + "px");
        target.style.setProperty("--spot-y", (event.clientY - rect.top) + "px");
        target.style.setProperty("--spot-opacity", "1");
      }

      if (cursorX && cursorY) {
        cursor?.classList.add("is-visible");
        cursorX(event.clientX);
        cursorY(event.clientY);
      }
    };

    const onPointerOut = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-spotlight]") : null;
      if (target && event.relatedTarget instanceof Node && !target.contains(event.relatedTarget)) {
        target.style.setProperty("--spot-opacity", "0");
      }
    };

    const onCursorEnter = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-cursor]") : null;
      if (cursor && target) {
        cursor.classList.add("is-active");
        cursor.querySelector("span")!.textContent = target.dataset.cursor || "VIEW";
      }
      if (cursor && event.target instanceof Element && event.target.closest("a, button")) {
        cursor.classList.add("is-hovering");
      }
    };

    const onCursorLeave = (event: PointerEvent) => {
      if (!cursor || !(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>("[data-cursor]");
      if (target && event.relatedTarget instanceof Node && !target.contains(event.relatedTarget)) {
        cursor.classList.remove("is-active");
        cursor.querySelector("span")!.textContent = "";
      }
      if (event.target.closest("a, button")) cursor.classList.remove("is-hovering");
    };

    root.addEventListener("pointermove", onPointerMove, { passive: true });
    root.addEventListener("pointerout", onPointerOut);
    root.addEventListener("pointerover", onCursorEnter);
    root.addEventListener("pointerout", onCursorLeave);

    const magneticCleanups: Array<() => void> = [];
    const tiltCleanups: Array<() => void> = [];

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reducedMotion.matches) {
      document.body.classList.add("has-custom-cursor");

      if (cursor) gsap.set(cursor, { x: window.innerWidth / 2, y: window.innerHeight / 2 });

      gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((element) => {
        const xTo = gsap.quickTo(element, "x", { duration: 0.42, ease: "elastic.out(1, 0.45)" });
        const yTo = gsap.quickTo(element, "y", { duration: 0.42, ease: "elastic.out(1, 0.45)" });

        const move = (event: PointerEvent) => {
          const rect = element.getBoundingClientRect();
          xTo((event.clientX - rect.left - rect.width / 2) * 0.12);
          yTo((event.clientY - rect.top - rect.height / 2) * 0.16);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };

        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", leave);
        magneticCleanups.push(() => {
          element.removeEventListener("pointermove", move);
          element.removeEventListener("pointerleave", leave);
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((element) => {
        const rotateX = gsap.quickTo(element, "rotationX", { duration: 0.5, ease: "power3.out" });
        const rotateY = gsap.quickTo(element, "rotationY", { duration: 0.5, ease: "power3.out" });

        const move = (event: PointerEvent) => {
          const rect = element.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          rotateX(-y * 4.5);
          rotateY(x * 5.5);
        };
        const leave = () => {
          rotateX(0);
          rotateY(0);
        };

        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", leave);
        tiltCleanups.push(() => {
          element.removeEventListener("pointermove", move);
          element.removeEventListener("pointerleave", leave);
        });
      });
    }

    const context = gsap.context(() => {
      if (reducedMotion.matches) {
        gsap.set(".page-intro", { display: "none" });
        return;
      }

      const intro = gsap.timeline({
        defaults: { ease: "power4.inOut" },
        onComplete: () => gsap.set(".page-intro", { display: "none" }),
      });
      intro
        .set(".page-intro", { display: "grid", yPercent: 0 })
        .fromTo(".intro-mark", { autoAlpha: 0, y: 18, filter: "blur(8px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.65 })
        .to(".intro-mark", { autoAlpha: 0, y: -12, duration: 0.35, delay: 0.16 })
        .to(".page-intro", { yPercent: -100, duration: 0.95, ease: "power4.inOut" }, "-=0.06");

      gsap.set(".hero-title .split-char", {
        yPercent: 125,
        rotateX: -48,
        opacity: 0,
        filter: "blur(7px)",
        transformOrigin: "50% 100%",
      });

      const hero = gsap.timeline({ delay: 0.62, defaults: { ease: "power4.out" } });
      hero
        .fromTo(".hero-kicker", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.65 }, 0)
        .to(".hero-title .split-char", {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.82,
          stagger: 0.026,
        }, 0.12)
        .fromTo(".hero-description, .hero-actions, .hero-bottom", {
          autoAlpha: 0,
          y: 22,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.74,
          stagger: 0.12,
        }, 0.72)
        .fromTo(".hero-visual", {
          autoAlpha: 0,
          y: 36,
          scale: 0.95,
          rotateY: -4,
        }, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotateY: 0,
          duration: 1.15,
          ease: "power3.out",
        }, 0.2)
        .fromTo(".hero-scroll-cue", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 1.15);

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(element, {
          autoAlpha: 0,
          y: 28,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.82,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.to(".hero-photo-image", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.to(".appointment-image", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".appointment-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.utils.toArray<HTMLElement>(".work-card img").forEach((image) => {
        gsap.to(image, {
          yPercent: -7,
          ease: "none",
          scrollTrigger: {
            trigger: image.closest(".work-card") || image,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });

      const media = gsap.matchMedia();

      media.add("(min-width: 900px)", () => {
        const panels = gsap.utils.toArray<HTMLElement>("[data-story-panel]");
        const steps = gsap.utils.toArray<HTMLElement>("[data-story-step]");
        const current = document.querySelector<HTMLElement>(".story-current");
        const progressFill = document.querySelector<HTMLElement>(".story-progress-fill");

        if (panels.length !== 3) return;

        document.documentElement.classList.add("story-scenes-ready");
        gsap.set(panels.slice(1), { autoAlpha: 0, yPercent: 8, scale: 0.985 });

        const story = gsap.timeline({
          scrollTrigger: {
            trigger: ".story-section",
            start: "top top",
            end: "+=210%",
            pin: ".story-pin",
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const active = Math.min(2, Math.floor(self.progress * 3));
              steps.forEach((step, index) => {
                step.classList.toggle("is-active", index === active);
                step.setAttribute("aria-current", index === active ? "step" : "false");
              });
              if (current) current.textContent = "0" + (active + 1);
            },
          },
        });

        story
          .to(panels[0], { autoAlpha: 0, yPercent: -8, scale: 0.985, duration: 1, ease: "none" }, 0.92)
          .to(panels[1], { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1, ease: "none" }, 0.92)
          .to(panels[1], { autoAlpha: 0, yPercent: -8, scale: 0.985, duration: 1, ease: "none" }, 1.92)
          .to(panels[2], { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1, ease: "none" }, 1.92);

        if (progressFill) story.to(progressFill, { scaleY: 1, duration: 2.8, ease: "none" }, 0);

        const stepCleanups: Array<() => void> = [];
        steps.forEach((step, index) => {
          const jumpToStep = () => {
            const trigger = story.scrollTrigger;
            if (!trigger) return;
            const chapterStops = [0.03, 0.39, 0.74];
            const target = trigger.start + (trigger.end - trigger.start) * chapterStops[index];
            lenis.scrollTo(target, { duration: 0.9 });
          };
          step.addEventListener("click", jumpToStep);
          stepCleanups.push(() => step.removeEventListener("click", jumpToStep));
        });

        return () => {
          stepCleanups.forEach((cleanup) => cleanup());
          document.documentElement.classList.remove("story-scenes-ready");
          story.scrollTrigger?.kill();
          story.kill();
        };
      });

      media.add("(max-width: 899px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-story-panel]").forEach((panel) => {
          gsap.fromTo(panel, { autoAlpha: 0, y: 30 }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });

      const progressFill = document.querySelector<HTMLElement>(".scroll-progress-fill");
      const progressValue = document.querySelector<HTMLElement>(".scroll-progress-value");
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (progressFill) progressFill.style.transform = "scaleX(" + self.progress + ")";
          if (progressValue) progressValue.textContent = Math.round(self.progress * 100).toString().padStart(2, "0");
        },
      });

      ScrollTrigger.create({
        trigger: ".site-header",
        start: "top top",
        end: "max",
        toggleClass: { targets: ".site-header", className: "is-scrolled" },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      magneticCleanups.forEach((cleanup) => cleanup());
      tiltCleanups.forEach((cleanup) => cleanup());
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerout", onPointerOut);
      root.removeEventListener("pointerover", onCursorEnter);
      root.removeEventListener("pointerout", onCursorLeave);
      document.body.classList.remove("has-custom-cursor");
      context.revert();
      lenis.destroy();
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <div className="page-intro" aria-hidden="true">
        <div className="intro-mark">
          <span>ARO</span>
          <i />
          <small>THE BARBER / NORTH HOLLYWOOD</small>
        </div>
      </div>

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
