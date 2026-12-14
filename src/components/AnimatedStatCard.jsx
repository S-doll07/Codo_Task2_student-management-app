
import { useEffect, useState } from "react";
import "./AnimatedStatCard.css";

function AnimatedStatCard({
  title,
  value,
  icon: Icon,
  accent = "#48D9F0",
  subtitle = "Updated automatically",
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = Math.max(0, Number(value) || 0);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(target);
      return;
    }

    let animationFrame;
    const duration = 1200;
    let startTime;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      // Smooth ease-out animation
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    setCount(0);
    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [value]);

  return (
    <article
      className="animated-stat-card"
      style={{ "--stat-accent": accent }}
    >
      <div className="stat-card-top">
        <div className="stat-icon">
          {Icon && <Icon size={23} strokeWidth={1.8} />}
        </div>

        <span className="stat-indicator">
          <span className="indicator-dot"></span>
          Live
        </span>
      </div>

      <div className="stat-number">
        {count.toLocaleString("en-IN")}
      </div>

      <div className="stat-title">{title}</div>

      <div className="stat-subtitle">{subtitle}</div>

      <div className="stat-accent-line"></div>
    </article>
  );
}

export default AnimatedStatCard;