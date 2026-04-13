import './services.css'
import React from 'react'
import ai from '../assets/ai.svg';
import auto from '../assets/auto.svg'
import code from '../assets/code.svg'
const services = () => {
  return (
    <div className='services'>
      <div className='section-zero'>
        <h5 id='main-txt'>SERVICES</h5>
        <h1 id='sub-txt'>Our Services</h1>
      </div>
      <div className='section-one'>
         <div className='first-block-s'><img src={ai} alt="AI"  /><p>Intelligent Automation & Data</p>
         <ul><li>Artificial Intelligence Development (AI & ML)</li>
         <li>Data Analytics & Business Intelligence</li>
        <li>Chatbot Development (AI & ML)</li>
        <li>RPA (Robotic Process Automation)</li></ul>
         </div>
         <div className='second-block-s'><img src={auto} alt="Auto"  /><p>Modern Development & Delivery</p>
         <ul><li>End-to-end Web Development with UX/UI Design</li>
         <li>Mobile App Development</li>
         <li>SaaS Products Development</li></ul></div>
      </div>
      <div className='section-two'>
        <div className='third-block-s'><img src={code} alt="Code"  /><p>Infrastructure & Emerging Tech</p>
        <ul><li>Cloud Deployment</li>
        <li>IoT Development</li></ul></div>
        <div className='fourth-block-s'><p>Technical Strategy & audits</p>
        <button className='btn-s'>Explore Services <span className='arrow' style={{ fontSize: "20px" }}>&#8594;</span></button></div>
      </div>
    </div>
  )
}

export default services
