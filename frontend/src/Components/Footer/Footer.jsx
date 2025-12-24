import React from 'react'
import './Footer.css'
import footer_logo from '../Assets/logo_big.png'
import instagram from '../Assets/instagram_icon.png'
import pintrester from '../Assets/pintester_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'


const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={footer_logo} alt="" />
        <p>SHOPPER</p>
      </div>
      <ul className='footer-links'>
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <div className="footer-social-icon">
        <div className="footer-icons-container">
            <a href="https://www.instagram.com/saikishoreravuru/"><img src={instagram} alt="instagram_icon" /></a>
        </div>
        <div className="footer-icons-container">
            <a href="https://www.linkedin.com/in/saikishore-ravuru-772003254/"> <img src={pintrester} alt="pintrest_icon" /> </a>
        </div>
        <div className="footer-icons-container">
            <a href="https://web.whatsapp.com/"> <img src={whatsapp_icon} alt="what'sapp_icon" /> </a> 
        </div> 
      </div>
      <div className="footer-copyright">
        <hr/>
        <p>Copyright @2024 - All Rights Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
