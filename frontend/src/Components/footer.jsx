import React from 'react'
import './footer.css'

const footer = () => {
  return (
    <div className='footer-element'>
       <div className="footer-element-left">
            <span id='footer-name'>NALIVANCE</span>
                <div>
                <span className='footer-links'>© 2026 Nalivance. All right reserved.</span>
                <span className='footer-links'>Powered by VP Creative Studio</span>
                </div>
        </div> 
       <div className="footer-element-right">
            <ul className='footer-links'>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>LinkedIn</li>
                <li>Github</li>
            </ul>
       </div>
    </div>
  )
}

export default footer
