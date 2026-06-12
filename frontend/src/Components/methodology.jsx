import './methodology.css'
import React from 'react'

const methodology = () => {
  return ( 
   <section className='methodology'>
    <span className='section-title'>The Methodology</span>
    <h1>Structured, Transparent, Guranteed.</h1>
    <div className='methodology-cards'>
      <div className='methodology-card'>
        <h3>The Client-Centric Process</h3>
        <p className='about-element-text'>We follow a lean, iterative Agile methodology for maximum flexibility and transparency.</p>
        </div>
      <div className='methodology-card'>
        <h3>Our Quality Guarantee</h3>
        <p className='about-element-text'>We Stand By Our Code. We prioritize clean, well-documented code and comprehensive testing. We offer a 30-day post-launch warranty on all custom development to ensure stability and immediate support.</p>
        </div>
      <div className='methodology-card'>
        <h3>Technology Stack Confidence</h3>
        <p className='about-element-text'>Modern Tools for Future-Proof Solutions. We select technology based on performance, scalability, and security. We leverage Python, React/Vue, Node.js, and leading cloud infrastructure to build solutions that will last.</p>
        </div>
    </div>

    <h1 className='heading-m'>APPORACH</h1>

    <div className='steps'>
      <div className='step'>Step 1: Discovery & Strategy: Define the problem and map the technical solution.</div>
      <div className='step'>Step 2: Prototype & Design: Create clickable wireframes and high-fidelity UI/UX</div>
      <div className='step'>Step 3: Development Sprints: Build in short cycles, sharing progress every two weeks.</div>
      <div className='step'>Step 4: Quality Assurance & Launch: Rigorous testing and secure, smooth deployment.</div>
    </div>
   </section>
  )
}

export default methodology
