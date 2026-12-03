type ScissorTransitionProps = {
  className?: string;
};

export default function ScissorTransition({ className = "" }: ScissorTransitionProps) {
  return (
    <svg className={"scissor-art " + className} viewBox="0 0 112 54" aria-hidden="true">
      <g className="scissor-top">
        <path d="M56 27 108 5" />
        <path d="M56 27 101 12" />
        <path d="M14 8 C5 9 3 20 10 26 C16 31 26 27 30 21 L45 14" />
        <circle cx="15" cy="16" r="7.5" />
      </g>
      <g className="scissor-bottom">
        <path d="M56 27 108 49" />
        <path d="M56 27 101 42" />
        <path d="M14 46 C5 45 3 34 10 28 C16 23 26 27 30 33 L45 40" />
        <circle cx="15" cy="38" r="7.5" />
      </g>
      <circle cx="56" cy="27" r="3.4" fill="#b39a6b" stroke="none" />
      <circle cx="56" cy="27" r="5.5" stroke="#b39a6b" opacity=".55" />
    </svg>
  );
}
