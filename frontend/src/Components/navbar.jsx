import './navbar.css'
import logo from '../assets/Logo.png'
import React from 'react'

const navbar = () => {
  return (
    <div className='navbar-div'>
        <img src={logo} alt='logo' />
        <div className='navbar-div-right'>
          <nav>
              <ul>
                  <li>HOME</li>
                  <li>SERVICES</li>
                  <li>PORTFOLIO</li>
                  <li>APPROCH</li>
                  <li>ABOUT</li> 
              </ul>
          </nav>
          <button id='contact-btn'>CONTACT</button>
        </div>
    </div>
  )
}

export default navbar
