
import "./BackgroundEffects.css";

// Dense background starfield
const stars = Array.from({ length: 220 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 61 + 7) % 100}%`,
  delay: `${(i * 0.37) % 8}s`,
  duration: `${2 + (i % 5)}s`,
  size: i % 15 === 0 ? 3 : i % 5 === 0 ? 2 : 1,
  bright: i % 9 === 0
}));

// Large sparkling stars
const sparkles = Array.from({ length: 35 }, (_, i) => ({
  left: `${(i * 47 + 19) % 100}%`,
  top: `${(i * 67 + 11) % 100}%`,
  delay: `${(i * 0.8) % 10}s`,
  duration: `${3 + (i % 4)}s`
}));

// Shooting stars
const shootingStars = [
  { top: "18%", delay: "2s", duration: "12s" },
  { top: "43%", delay: "9s", duration: "16s" },
  { top: "70%", delay: "15s", duration: "18s" }
];

function BackgroundEffects() {
  return (
    <div className="background-effects" aria-hidden="true">

      {/* Deep cosmic sky */}
      <div className="cosmic-nebula nebula-one" />
      <div className="cosmic-nebula nebula-two" />
      <div className="cosmic-nebula nebula-three" />

      {/* Green Northern Lights */}
      <div className="aurora-layer">
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="aurora aurora-three" />
        <div className="aurora aurora-four" />
        <div className="aurora aurora-five" />
      </div>

      {/* Distant stars */}
      <div className="space-stars">
        {stars.map((star, index) => (
          <span
            key={index}
            className={`space-star ${star.bright ? "bright-star" : ""}`}
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration
            }}
          />
        ))}
      </div>

      {/* Larger starbursts */}
      <div className="sparkle-layer">
        {sparkles.map((star, index) => (
          <span
            key={index}
            className="cosmic-sparkle"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
              animationDuration: star.duration
            }}
          />
        ))}
      </div>

      {/* Shooting stars */}
      <div className="shooting-layer">
        {shootingStars.map((star, index) => (
          <span
            key={index}
            className="shooting-star"
            style={{
              top: star.top,
              animationDelay: star.delay,
              animationDuration: star.duration
            }}
          />
        ))}
      </div>

    </div>
  );
}

export default BackgroundEffects;