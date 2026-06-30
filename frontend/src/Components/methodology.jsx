import "./methodology.css";

const Methodology = () => {
  return (
    <section className="methodology">

      <div className="methodology-header">
        <span className="section-title">THE METHODOLOGY</span>

        <h1 className="methodology-title">
          Structured, Transparent, Guaranteed.
        </h1>
      </div>

      <div className="methodology-cards">

        <div className="methodology-card">
          <h3>The Client-Centric Process</h3>

          <div className="card-line"></div>

          <p>
            We follow a lean, iterative Agile methodology for maximum
            flexibility and transparency.
          </p>
        </div>

        <div className="methodology-card">
          <h3>Our Quality Guarantee</h3>

          <div className="card-line"></div>

          <p>
            We prioritize clean, well-documented code and comprehensive
            testing. Every solution undergoes rigorous quality assurance and is
            backed by a 30-day post-launch warranty.
          </p>
        </div>

        <div className="methodology-card">
          <h3>Technology Stack Confidence</h3>

          <div className="card-line"></div>

          <p>
            We select technology based on scalability, performance and
            maintainability using modern frameworks and cloud infrastructure.
          </p>
        </div>

      </div>

      <div className="approach-header">

        <div className="divider"></div>

        <h2>APPROACH</h2>

        <div className="divider"></div>

      </div>

      <p className="approach-subtitle">
        A clear, step-by-step process that ensures quality and delivers
        results.
      </p>

      <div className="approach-grid">

        <div className="approach-card">

          <span className="step-number">STEP 1</span>
          <div className="card-line"></div>
          <h3>Discover & Strategy</h3>
          <p>
            Define the problem and map the technical solution.
          </p>
        </div>
        <div className="arrow">›</div>
        <div className="approach-card">

          <span className="step-number">STEP 2</span>
          <div className="card-line"></div>
          <h3>Prototype & Design</h3>
          <p>
            Create clickable wireframes and high-fidelity UI/UX.
          </p>
        </div>
        <div className="arrow">›</div>

        <div className="approach-card">
          <span className="step-number">STEP 3</span>
          <div className="card-line"></div>
          <h3>Development Sprints</h3>
          <p>
            Build in short cycles while sharing progress every two weeks.
          </p>
        </div>
        <div className="arrow">›</div>
        <div className="approach-card">
          <span className="step-number">STEP 4</span>
          <div className="card-line"></div>
          <h3>QA & Launch</h3>
          <p>
            Rigorous testing followed by a secure, smooth deployment.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Methodology;