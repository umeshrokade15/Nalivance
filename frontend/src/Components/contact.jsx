import './contact.css'
import React from 'react'
import Map from '../assets/World-map.jpg'
import {
  Mail,
  MapPin,
  Link,
  Share2,
  ArrowRight,
  Coffee,
} from "lucide-react";

const contact = () => {
  return (
      <div className="contact-element">

        <span className="section-title">
          CONTACT
        </span>

        <h1>
          Let's Build Something
          <br/>
          <span className='label'>Extraordinary</span>
        </h1>
        
        <p>
          Ready to evolve your digital presence? Fill out the form
          or reach out directly. We'd love to discuss your next
          project.
        </p>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-icon">
              <Mail size={28}/>
            </div>
            <h1>Email Us</h1>
            <p>hello@nalivance.com</p>
          </div>
          <div className="contact-info">
            <img src={Map}  alt="Map" className="hq-map"/>
            <div className="contact-icon">
              <MapPin size={28}/>
            </div>
            <h1>Headquarters</h1>
            <p>Pune, India</p>
          </div>
        </div>
        <a href="https://forms.gle/pGgyLftxGDAPm2GHA" target="_blank" rel="noopener noreferrer" className='letstalk-anchor'>
          <div className="letstalk-grid"> 
            <div className='letstalk-btn'>
              <div className="contact-icon">
                <Coffee size={28}/>
              </div>
              <h1>Let's Talk</h1>
              <p>Grab a virtual coffee and discuss your next project.</p>
            </div>
            <div id="arrow-icon">
              <ArrowRight size={50}/>
            </div>
          </div>
        </a>
      </div>
  );
}
export default contact

//https://forms.gle/pGgyLftxGDAPm2GHA