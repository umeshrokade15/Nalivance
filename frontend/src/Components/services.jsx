import './services.css'
import React from 'react'

const Services = () => {
  return (
    <div className='services'>

      <div className='section-zero'>
        <h5 id='main-txt'>SERVICES</h5>
        <h1 id='sub-txt'>Our Services</h1>
        <p className='services-subtitle'>
          Intelligent solutions designed to automate, scale, and accelerate your business.
        </p>
      </div>

      <div className='section-one'>

        <div className='first-block-s'>
          <h3>Intelligent Automation & Data</h3>
          <div className='card-gold-line'></div>
          <ul className='service-list'>
            <li>
              <span className='li-title'>Artificial Intelligence Development (AI & ML)</span>
              <span className='li-desc'>Build intelligent models that learn, predict and drive outcomes.</span>
            </li>
            <li>
              <span className='li-title'>Data Analytics & Business Intelligence</span>
              <span className='li-desc'>Turn data into actionable insights that fuel smarter decisions.</span>
            </li>
            <li>
              <span className='li-title'>Chatbot Development (AI & ML)</span>
              <span className='li-desc'>Create conversational experiences that engage and convert.</span>
            </li>
            <li>
              <span className='li-title'>RPA (Robotic Process Automation)</span>
              <span className='li-desc'>Automate repetitive tasks and streamline business processes.</span>
            </li>
          </ul>
        </div>

        <div className='second-block-s'>
          <h3>Modern Development & Delivery</h3>
          <div className='card-gold-line'></div>
          <ul className='service-list'>
            <li>
              <span className='li-title'>End-to-end Web Development with UI/UX Design</span>
              <span className='li-desc'>High-performance websites with intuitive user experiences.</span>
            </li>
            <li>
              <span className='li-title'>Mobile App Development</span>
              <span className='li-desc'>Native and cross-platform apps for iOS, Android and beyond.</span>
            </li>
            <li>
              <span className='li-title'>SaaS Products Development</span>
              <span className='li-desc'>Scalable, secure SaaS platforms built to solve real-world problems.</span>
            </li>
          </ul>
        </div>

      </div>

      <div className='section-two'>

        <div className='third-block-s'>
          <h3>Infrastructure & Emerging Tech</h3>
          <div className='card-gold-line'></div>
          <ul className='service-list'>
            <li>
              <span className='li-title'>Cloud Deployment</span>
              <span className='li-desc'>Secure, scalable and cost-efficient cloud solutions tailored to your needs.</span>
            </li>
            <li>
              <span className='li-title'>IoT Development</span>
              <span className='li-desc'>Build connected solutions that collect data, automate and drive efficiency.</span>
            </li>
          </ul>
        </div>

        <div className='fourth-block-s'>
          <h3>Why Choose Nalivance</h3>
          <div className='card-gold-line'></div>
          <ul className='service-list dot-list'>
            <li>
              <span className='li-title'>Expert Team</span>
              <span className='li-desc'>Senior engineers with deep domain experience.</span>
            </li>
            <li>
              <span className='li-title'>Agile Delivery</span>
              <span className='li-desc'>Iterative approach for faster delivery and continuous improvement.</span>
            </li>
            <li>
              <span className='li-title'>Transparent Communication</span>
              <span className='li-desc'>Clear updates and collaboration at every step.</span>
            </li>
            <li>
              <span className='li-title'>Enterprise Grade Solutions</span>
              <span className='li-desc'>Scalable, secure and built with best practices.</span>
            </li>
            <li>
              <span className='li-title'>Long-term Support</span>
              <span className='li-desc'>Reliable support and maintenance beyond delivery.</span>
            </li>
          </ul>
        </div>

      </div>

    </div>
  )
}

export default Services