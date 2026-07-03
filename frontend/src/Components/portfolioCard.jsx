import "./portfolioCard.css";

const PortfolioCard = ({
  id,
  title,
  subtitle,
  description,
  link,
}) => {
  return (
    <a
      href={link}
      className="portfolio-card"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="portfolio-number">
        {String(id).padStart(2, "0")}
      </span>

      <h3 className="card-title">
        {title}
      </h3>

      <span className="card-subtitle">
        {subtitle}
      </span>

      <p className="card-description">
        {description}
      </p>

      <span className="card-link">
        View Project →
      </span>
    </a>
  );
};

export default PortfolioCard;