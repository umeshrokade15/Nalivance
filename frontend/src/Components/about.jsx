import React from "react";
import "./about.css";

const About = () => {
  return (
    <section className="about">
      <header className="about__header">
        <span className="section-title about__eyebrow">ABOUT NALIVANCE</span>

        <h1 className="about__title">Driven by Expertise.</h1>
        <h2 className="about__title--accent">Defined by Results.</h2>

        <p className="about__subtitle">
          We combine deep technical expertise with a relentless focus on
          outcomes to help businesses innovate, scale, and lead.
        </p>
      </header>

      <div className="about__grid">
        {/* Card 1 — Origin Story */}
        <div className="about__card">
          <div className="about__card-icon">
            <span className="material-symbols-outlined">explore</span>
          </div>
          <h3 className="about__card-heading">Our Origin Story</h3>
          <p className="about__card-text">
            Founded by a team of technology veterans frustrated by the
            inefficiency of legacy IT firms. We started with a clear mission to
            deliver cutting-edge AI and Data solutions with the speed and
            personal touch of a highly specialized startup.
          </p>
        </div>

        {/* Card 2 — The Team */}
        <div className="about__card">
          <div className="about__card-icon">
            <span className="material-symbols-outlined">groups</span>
          </div>
          <h3 className="about__card-heading">The Team</h3>
          <p className="about__card-text">
            While we are a startup, our leadership brings decades of combined
            experience from Fortune 500 companies in AI engineering, data
            science, and enterprise architecture. Your project is managed by
            experts, not interns.
          </p>
        </div>

        {/* Card 3 — Core Values */}
        <div className="about__card">
          <div className="about__card-icon">
            <span className="material-symbols-outlined">verified_user</span>
          </div>
          <h3 className="about__card-heading">Our Core Values</h3>
          <ul className="about__values">
            <li className="about__value-item">
              <span className="material-symbols-outlined about__value-icon">check_circle</span>
              <span className="about__value-text">Clear communication and honest feedback at every stage.</span>
            </li>
            <li className="about__value-item">
              <span className="material-symbols-outlined about__value-icon">check_circle</span>
              <span className="about__value-text">Constantly researching and applying the latest advancements in AI and Cloud.</span>
            </li>
            <li className="about__value-item">
              <span className="material-symbols-outlined about__value-icon">check_circle</span>
              <span className="about__value-text">We own the outcome and deliver on our promises.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;