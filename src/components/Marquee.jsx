

const rowA = [
  "Web Development",
  "App Development",
  "SaaS Platforms",
  "AI / Machine Learning",
  "UI / UX Design",
  "SEO Optimization",
  "Digital Marketing",
  "Cloud Solutions",
];
// Your brand tagline, repeated so the strip is long enough to fill wide screens
const rowB = ["Innovate", "Develop", "Elevate", "Innovate", "Develop", "Elevate"];

// One scrolling strip. The list is repeated twice so the loop never shows a gap.
function Row({ words, reverse }) {
  const track = [...words, ...words];
  return (
    <div className={reverse ? "marquee-track reverse" : "marquee-track"}>
      {track.map((w, i) => (
        <span key={i}>
          {w}
          <i>✦</i>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <Row words={rowA} />
      <Row words={rowB} reverse />
    </div>
  );
}
