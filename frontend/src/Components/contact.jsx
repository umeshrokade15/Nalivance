import './contact.css'
import React from 'react'
import email from '../assets/email.svg';
import location from '../assets/location.svg';
import link from '../assets/link.svg';
import share from '../assets/share.svg';
const contact = () => {
  return (
    <section className='contact'> 
    <div className='contact-page'>
       <div className='leftside-c'>
      <span className='heading'>CONTACT</span>
      <p className='main-heading-c'>Lets Build Something Extraoridnary</p>
      <p className='sub-heading-c'>Ready evolve your digital presence ? fill out the form or react out via our social channels to start the conversation</p>
      <div className='email-c'>
      <img className='img-c' src={email} alt="email"  />
        <ul>
        <li className='heading-one'>Email Us</li>
        <li className='heading-two'>hello@navlivance.com</li>
        </ul>
      </div>
      <div className='location-c'>
      <img className='img-c' src={location} alt="location"  />
      <ul><li className='heading-one'>HEADQUATERS</li>
      <li className='heading-two'>Pune,India</li></ul>
      </div>
      <div >
       <img className='link-c' src={link} alt="link"  />
      <img  className='link-c'src={share} alt="share"  />
      </div>
      </div>

      <div className='rightside-c'>
       <div className='topside'>
        <div><p>FULL NAME</p>
        <input className='contact-input' type="text"  placeholder='Enter Name'/></div>
       <div> <p>EMAIL ADDRESS</p>
        <input className='contact-input' type="text" placeholder='Enter Email' /></div>
        </div>

        <p>SERVICE OF INTEREST</p>
        <input className='contact-input-2' type="text" placeholder='Select' />
        <p>MESSAGE</p>
        <textarea 
          className='contact-input-3' 
          placeholder='Tell us about your project...'>
        </textarea>

        <button className='btn-c'>Send Inquiry</button>
      </div>
    </div>

    </section>
  )
}

export default contact
