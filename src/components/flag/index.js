import { useId } from "react";

// Inline SVG flags for the only countries the site shows.
// Replaces react-world-flags, which bundled every country's flag (~1.3 MB of JS).
// Artwork taken from react-world-flags 1.6.0 (MIT).

function UnitedKingdom({ uid }) {
  const outer = `${uid}-gb-a`;
  const diag = `${uid}-gb-b`;
  return (
    <>
      <clipPath id={outer}><path d="M0 0v30h60V0z" /></clipPath>
      <clipPath id={diag}><path d="M30 15h30v15zv15H0zH0V0zV0h30z" /></clipPath>
      <g clipPath={`url(#${outer})`}>
        <path fill="#012169" d="M0 0v30h60V0z" />
        <path stroke="#fff" strokeWidth="6" d="m0 0 60 30m0-30L0 30" />
        <path stroke="#C8102E" strokeWidth="4" d="m0 0 60 30m0-30L0 30" clipPath={`url(#${diag})`} />
        <path stroke="#fff" strokeWidth="10" d="M30 0v30M0 15h60" />
        <path stroke="#C8102E" strokeWidth="6" d="M30 0v30M0 15h60" />
      </g>
    </>
  );
}

const FLAGS = {
  GB: { label: "United Kingdom", viewBox: "0 0 60 30", Art: UnitedKingdom },
  JP: {
    label: "Japan",
    viewBox: "0 0 900 600",
    Art: () => (
      <>
        <path fill="#fff" d="M0 0h900v600H0z" />
        <circle cx="450" cy="300" r="180" fill="#bc002d" />
      </>
    ),
  },
  ID: {
    label: "Indonesia",
    viewBox: "0 0 3 2",
    Art: () => (
      <>
        <path fill="#FFF" d="M0 0h3v2H0z" />
        <path fill="#CE1126" d="M0 0h3v1H0z" />
      </>
    ),
  },
};

export default function Flag({ code, className = "w-full", ...rest }) {
  const uid = useId().replace(/:/g, "");
  const flag = FLAGS[code];
  if (!flag) return null;
  const { label, viewBox, Art } = flag;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className={`block h-auto ${className}`}
      {...rest}
    >
      <Art uid={uid} />
    </svg>
  );
}
