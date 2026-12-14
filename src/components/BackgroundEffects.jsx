
import "./BackgroundEffects.css";

// Medium-density floating particles
const particles = [
  { x: "5%", y: "12%", size: 3, duration: 9, delay: 0 },
  { x: "12%", y: "35%", size: 2, duration: 11, delay: 2 },
  { x: "19%", y: "75%", size: 4, duration: 10, delay: 1 },
  { x: "25%", y: "20%", size: 2, duration: 12, delay: 4 },
  { x: "32%", y: "55%", size: 3, duration: 8, delay: 2 },
  { x: "38%", y: "88%", size: 2, duration: 10, delay: 5 },
  { x: "44%", y: "15%", size: 4, duration: 13, delay: 1 },
  { x: "50%", y: "45%", size: 2, duration: 9, delay: 3 },
  { x: "56%", y: "70%", size: 3, duration: 11, delay: 0 },
  { x: "62%", y: "25%", size: 2, duration: 10, delay: 4 },
  { x: "68%", y: "85%", size: 4, duration: 12, delay: 2 },
  { x: "74%", y: "40%", size: 3, duration: 9, delay: 5 },
  { x: "80%", y: "10%", size: 2, duration: 11, delay: 1 },
  { x: "86%", y: "60%", size: 4, duration: 10, delay: 3 },
  { x: "92%", y: "30%", size: 2, duration: 13, delay: 0 },
  { x: "97%", y: "80%", size: 3, duration: 9, delay: 4 },
  { x: "8%", y: "90%", size: 2, duration: 12, delay: 3 },
  { x: "22%", y: "48%", size: 3, duration: 10, delay: 5 },
  { x: "35%", y: "5%", size: 2, duration: 9, delay: 2 },
  { x: "48%", y: "95%", size: 4, duration: 11, delay: 4 },
  { x: "59%", y: "52%", size: 2, duration: 13, delay: 1 },
  { x: "71%", y: "5%", size: 3, duration: 10, delay: 3 },
  { x: "83%", y: "92%", size: 2, duration: 12, delay: 0 },
  { x: "95%", y: "48%", size: 3, duration: 9, delay: 5 },
  { x: "15%", y: "60%", size: 2, duration: 11, delay: 2 },
  { x: "41%", y: "35%", size: 3, duration: 10, delay: 4 },
  { x: "66%", y: "15%", size: 2, duration: 12, delay: 1 },
  { x: "89%", y: "72%", size: 4, duration: 9, delay: 3 },
];

// Independent twinkling stars
const stars = [
  { x: "9%", y: "22%", delay: 0 },
  { x: "18%", y: "85%", delay: 1.2 },
  { x: "29%", y: "10%", delay: 2.4 },
  { x: "37%", y: "67%", delay: 0.7 },
  { x: "46%", y: "30%", delay: 3 },
  { x: "54%", y: "90%", delay: 1.8 },
  { x: "63%", y: "48%", delay: 0.4 },
  { x: "72%", y: "18%", delay: 2.1 },
  { x: "79%", y: "77%", delay: 3.5 },
  { x: "88%", y: "38%", delay: 1 },
  { x: "96%", y: "12%", delay: 2.8 },
  { x: "25%", y: "42%", delay: 1.5 },
];

function BackgroundEffects() {
  return (
    <div className="background-effects" aria-hidden="true">

      {/* Soft neon atmosphere */}
      <div className="neon-glow glow-one"></div>
      <div className="neon-glow glow-two"></div>
      <div className="neon-glow glow-three"></div>

      {/* Floating particles */}
      <div className="floating-layer">
        {particles.map((particle, index) => (
          <span
            key={`particle-${index}`}
            className="neon-particle"
            style={{
              left: particle.x,
              top: particle.y,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Twinkling stars */}
      <div className="twinkle-layer">
        {stars.map((star, index) => (
          <span
            key={`star-${index}`}
            className="twinkle-star"
            style={{
              left: star.x,
              top: star.y,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

    </div>
  );
}

export default BackgroundEffects;