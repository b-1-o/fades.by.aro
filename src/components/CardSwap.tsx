import { useEffect, useRef, type KeyboardEvent, type PointerEvent, type MouseEvent } from "react";

export interface CardSwapItem {
  number: string;
  kicker: string;
  title: string;
  emphasis: string;
  description: string;
  foot: string;
  image: string;
  alt: string;
  label: string;
}

interface CardSwapProps {
  items: CardSwapItem[];
  activeIndex: number;
  onChange: (index: number) => void;
  delay?: number;
  autoPlay?: boolean;
}

export default function CardSwap({
  items,
  activeIndex,
  onChange,
  delay = 6200,
  autoPlay = true,
}: CardSwapProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const activeIndexRef = useRef(activeIndex);
  const onChangeRef = useRef(onChange);

  activeIndexRef.current = activeIndex;
  onChangeRef.current = onChange;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !autoPlay || items.length < 2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    if (reducedMotion.matches || coarsePointer.matches) return;

    let inView = false;
    let hovered = false;
    let timer = 0;

    const syncTimer = () => {
      if (timer) window.clearInterval(timer);
      timer = 0;

      if (!inView || hovered || document.visibilityState !== "visible") return;

      timer = window.setInterval(() => {
        onChangeRef.current((activeIndexRef.current + 1) % items.length);
      }, Math.max(5000, delay));
    };

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          inView = entries[0]?.isIntersecting ?? false;
          syncTimer();
        }, { threshold: 0.3 })
      : null;

    if (observer) observer.observe(root);
    else inView = true;

    const onEnter = () => {
      hovered = true;
      syncTimer();
    };
    const onLeave = () => {
      hovered = false;
      syncTimer();
    };
    const onVisibility = () => syncTimer();

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    syncTimer();

    return () => {
      if (timer) window.clearInterval(timer);
      observer?.disconnect();
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [autoPlay, delay, items.length]);

  if (items.length === 0) return null;

  const next = () => onChange((activeIndex + 1) % items.length);
  const previous = () => onChange((activeIndex + items.length - 1) % items.length);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
    dragged.current = false;
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;

    dragged.current = true;
    if (dx < 0) next();
    else previous();

    window.setTimeout(() => {
      dragged.current = false;
    }, 0);
  };

  const onPointerCancel = () => {
    pointerStart.current = null;
    dragged.current = false;
  };

  const onCardClick = (event: MouseEvent<HTMLButtonElement>, index: number, position: number) => {
    if (dragged.current) {
      event.preventDefault();
      return;
    }

    if (position === 0) next();
    else onChange(index);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      next();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      previous();
    }
  };

  return (
    <div
      ref={rootRef}
      className="card-swap"
      role="region"
      aria-label="Aro's three-step barbering process"
      aria-roledescription="carousel"
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onKeyDown={onKeyDown}
    >
      <div className="card-swap-stage">
        {items.map((item, index) => {
          const position = (index - activeIndex + items.length) % items.length;
          return (
            <button
              className="card-swap-card"
              type="button"
              key={item.number}
              data-position={position}
              aria-label={`${item.label}. ${position === 0 ? "Current card" : "Bring card to front"}`}
              aria-pressed={position === 0}
              tabIndex={position === 0 ? 0 : -1}
              onClick={(event) => onCardClick(event, index, position)}
            >
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" draggable={false} />
              <span className="card-swap-rim" aria-hidden="true" />
              <span className="card-swap-topline">
                <span>ARO / THE PROCESS</span>
                <span>{item.number} — 03</span>
              </span>
              <span className="card-swap-bottom">
                <span className="card-swap-caption">
                  <span>{item.kicker}</span>
                  <strong>{item.title}<br /><em>{item.emphasis}</em></strong>
                  <small>{item.foot}</small>
                </span>
                <span className="card-swap-index">{item.number}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
