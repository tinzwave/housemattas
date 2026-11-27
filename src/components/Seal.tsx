import { Mark } from "./Logo";

/**
 * A round seal: the brand promise set on a slowly turning ring around the mark.
 * Reads like an embossed stamp on a title deed.
 */
export default function Seal({ className = "" }: { className?: string }) {
  const text = "BUILDING COMFORT • SECURING FUTURES • CREATING LEGACIES • ";
  return (
    <div className={`relative aspect-square ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="seal-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.6" />
        <text fill="currentColor" style={{ fontFamily: "var(--font-mulish)", fontSize: "9.6px", fontWeight: 700, letterSpacing: "2.55px" }}>
          <textPath href="#seal-ring" textLength="488" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Mark tone="light" className="h-[26%] w-auto" />
      </div>
    </div>
  );
}
