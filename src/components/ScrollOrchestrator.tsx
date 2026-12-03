import { useEffect } from "react";

export default function ScrollOrchestrator() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".site-shell");
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const header = root.querySelector<HTMLElement>(".site-header");
    const progressFill = root.querySelector<HTMLElement>(".scroll-progress-fill");
    const progressValue = root.querySelector<HTMLElement>(".scroll-progress-value");

    let scrollFrame = 0;

    const updateScrollUI = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

        if (progressFill) progressFill.style.transform = `scaleX(${progress})`;
        if (progressValue) {
          progressValue.textContent = String(Math.round(progress * 100)).padStart(2, "0");
        }
        header?.classList.toggle("is-scrolled", window.scrollY > 24);
      });
    };

    const revealNodes = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    let revealObserver: IntersectionObserver | null = null;

    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      revealNodes.forEach((node) => node.classList.add("is-revealed"));
    } else {
      revealNodes.forEach((node) => node.classList.add("reveal-pending"));
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      }, {
        threshold: 0.08,
        rootMargin: "0px 0px -32px 0px",
      });
      revealNodes.forEach((node) => revealObserver?.observe(node));
    }

    const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-story-panel]"));
    const steps = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-story-step]"));
    const current = root.querySelector<HTMLElement>(".story-current");
    const fill = root.querySelector<HTMLElement>(".story-progress-fill");

    const setActiveStep = (index: number) => {
      steps.forEach((step, stepIndex) => {
        const active = stepIndex === index;
        step.classList.toggle("is-active", active);
        step.setAttribute("aria-current", active ? "step" : "false");
      });
      if (current) current.textContent = `0${index + 1}`;
      if (fill) fill.style.transform = `scaleY(${(index + 1) / Math.max(1, panels.length)})`;
    };

    let storyObserver: IntersectionObserver | null = null;
    if (panels.length && "IntersectionObserver" in window) {
      storyObserver = new IntersectionObserver((entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = panels.indexOf(visible.target as HTMLElement);
        if (index >= 0) setActiveStep(index);
      }, {
        threshold: [0.15, 0.35, 0.55],
        rootMargin: "-18% 0px -42% 0px",
      });
      panels.forEach((panel) => storyObserver?.observe(panel));
    }

    const stepCleanups = steps.map((step, index) => {
      const jump = () => {
        panels[index]?.scrollIntoView({
          behavior: reducedMotion.matches ? "auto" : "smooth",
          block: "center",
        });
      };
      step.addEventListener("click", jump);
      return () => step.removeEventListener("click", jump);
    });

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    return () => {
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      window.removeEventListener("scroll", updateScrollUI);
      revealObserver?.disconnect();
      storyObserver?.disconnect();
      stepCleanups.forEach((cleanup) => cleanup());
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
    </>
  );
}
