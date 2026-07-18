import { useState, useEffect, lazy, Suspense, Component } from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import "./hero.css";

const HeroScene = lazy(() => import("./HeroScene"));

class SceneErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    console.error("3D scene failed:", error);
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

export default function Hero() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= 768
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="hero">
      <div className="hero-left">
        <span className="eyebrow">DATA. STRATEGY. IMPACT.</span>

        <h1>Precision Intelligence.</h1>
        <h1 id="golden-h1">Limitless Potential.</h1>

        <div className="hero-line" />

        <p>
          We turn complex data into clear direction and powerful outcomes for
          your business.
        </p>

        <div className="buttons">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary"
            onClick={() => window.open("https://forms.gle/pGgyLftxGDAPm2GHA", "_blank")}
          >
            Start Your Project →
          </motion.button>

          <Link to="portfolio" smooth duration={500} offset={-90}>
            <button className="btn-secondary">
              ▶ View Portfolio
            </button>
          </Link>
        </div>

        <div className="stats">
          <div className="stat">
            <h2>50+</h2>
            <span>Projects Delivered</span>
          </div>

          <div className="stat-divider" />

          <div className="stat">
            <h2>30+</h2>
            <span>Happy Clients</span>
          </div>

          <div className="stat-divider" />

          <div className="stat">
            <h2>98%</h2>
            <span>Success Rate</span>
          </div>
        </div>
      </div>

      {!isMobile && (
        <div className="hero-right">
          <SceneErrorBoundary>
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </SceneErrorBoundary>
        </div>
      )}
    </section>
  );
}