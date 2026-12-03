import type { PointerEvent, ReactNode } from "react";

type TiltedCardProps = {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
};

/** Lightweight 3D pointer tilt with a moving glare layer. */
export default function TiltedCard({ children, className = "", maxTilt = 6 }: TiltedCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const rotateY = (x / bounds.width - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y / bounds.height) * maxTilt * 2;

    element.style.setProperty("--tilt-x", rotateX.toFixed(2) + "deg");
    element.style.setProperty("--tilt-y", rotateY.toFixed(2) + "deg");
    element.style.setProperty("--glare-x", x + "px");
    element.style.setProperty("--glare-y", y + "px");
    element.dataset.tilting = "true";
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    const element = event.currentTarget;
    element.style.setProperty("--tilt-x", "0deg");
    element.style.setProperty("--tilt-y", "0deg");
    element.dataset.tilting = "false";
  };

  return (
    <div
      className={("tilted-card " + className).trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-tilting="false"
    >
      {children}
      <span className="tilted-card-glare" aria-hidden="true" />
    </div>
  );
}