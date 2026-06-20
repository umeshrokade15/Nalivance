import React from 'react'
import './about.css'

const about = () => {
  return (
    <div className='about-element'>
      <span className='section-title'>ABOUT NALIVANCE</span>
      <h1>Driven by Expertise. Defined by Results.</h1>
      <div className="about-card">
        <div className="about-cards">
          <h3 className='about-heading'>Our Origin Story</h3>
          <p className='about-element-text'> Founded by a team of technology veterans frustrated by the inefficiency of legacy IT firms. 
            We started with a clear mission: to deliver cutting-edge AI and Data solutions with the speed and personal 
            touch of a highly specialized startup.</p>
        </div>
        <div className="about-cards">
          <h3 className='about-heading'>The Team</h3>
          <p className='about-element-text'>While we are a startup, our core leadership brings decades of combined 
            experience from Fortune 500 companies in AI engineering, data science, 
            and enterprise architecture. Your project is managed by experts, not interns.</p>
        </div>
        <div className="about-cards">
          <h3 className='about-heading'>Our Core Values</h3>
          <ul className="space-y-4">
            <li>
              <span className="icon-check">check_circle</span>
               <span className='check-element-text'><p>Clear communication and honest feedback at every stage.</p></span>
            </li>
            <li>
              <span className="icon-check">check_circle</span>
               <span className='check-element-text'><p>Constantly researching and applying the latest advancements in AI and Cloud.</p></span>
            </li>
            <li>
              <span className="icon-check">check_circle</span>
              <span className='check-element-text'><p>We own the outcome and deliver on our promises.</p></span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default about
