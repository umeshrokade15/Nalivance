import './navbar.css'
import logo from '../assets/Nalivance colour Logo f.png'
import React from 'react'
import { Link, Element } from 'react-scroll'

const navbar = () => {
  return (
    <div className='navbar-div'>
        <img src={logo} alt='logo' /> 
        <div className='navbar-div-right'>
          <nav>
              <ul>
                  <li><Link to="footer-element" smooth={true} className='nav-link'>HOME</Link></li>
                  <li><Link to="about-element" smooth={true} className='nav-link'>SERVICES</Link></li>
                  <li><Link to="portfolio-element" smooth={true} className='nav-link'>PORTFOLIO</Link></li>
                  <li><Link to="footer-element" smooth={true} className='nav-link'>APPROCH</Link></li>
                  <li><Link to="about-element" smooth={true} className='nav-link'>ABOUT</Link></li> 
              </ul>
          </nav>
          <button id='contact-btn'>CONTACT</button>
        </div>
    </div>
  )
}

export default navbar
