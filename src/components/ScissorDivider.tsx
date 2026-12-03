export default function ScissorDivider() {
  return (
    <div className="scissor-divider" data-reveal aria-hidden="true">
      <span className="scissor-divider-line" />
      <svg viewBox="0 0 120 54" role="presentation">
        <g className="scissor-upper">
          <path d="M60 27 L110 5 L105 17 L63 31 Z" />
          <path d="M59 26 C47 20 35 12 26 8 C15 3 7 11 10 20 C13 29 25 31 31 22 L43 15" />
          <circle cx="19" cy="14" r="8.5" />
        </g>
        <g className="scissor-lower">
          <path d="M60 27 L110 49 L105 37 L63 23 Z" />
          <path d="M59 28 C47 34 35 42 26 46 C15 51 7 43 10 34 C13 25 25 23 31 32 L43 39" />
          <circle cx="19" cy="40" r="8.5" />
        </g>
        <circle className="scissor-pivot" cx="60" cy="27" r="4.2" />
      </svg>
      <span className="scissor-divider-line" />
    </div>
  );
}
