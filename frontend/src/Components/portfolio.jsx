import { useState, useEffect } from "react";
import "./portfolio.css";
import PortfolioCard from "./portfolioCard";
import portfolioData from "./portfolioData";

const Portfolio = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 670);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const visibleProjects =
    isMobile && !expanded ? portfolioData.slice(0, 2) : portfolioData;

  return (
    <section className="portfolio">

      <div className="portfolio-header">
        <span className="section-title">PORTFOLIO</span>

        <h1 className="portfolio-title">Real Solution. Proven Scale</h1>

        <p className="portfolio-description">
          A showcase of digital architectures we've brought to life—where
          precision meets aesthetic perfection.
        </p>
      </div>

      <div className="portfolio-grid">
        {visibleProjects.map((project) => (
          <PortfolioCard key={project.id} {...project} />
        ))}
      </div>

      {isMobile && (
        <button
          className={`portfolio-toggle ${expanded ? "expanded" : ""}`}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span>
            {expanded ? "Show Less" : `View All ${portfolioData.length} Projects`}
          </span>
          <span className="toggle-arrow">{expanded ? "↑" : "↓"}</span>
        </button>
      )}

    </section>
  );
};

export default Portfolio;