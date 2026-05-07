import React from 'react'
import { FaEnvelope, FaGithub, FaLinkedin, FaFacebook, FaWhatsapp } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
        <div className="footer-container">
            <div className="footer-brand">
                <h2>DM</h2>
                <p>Building digital experiences with precision.</p>
            </div>

            <div className="footer-socials">
                <a href="mailto:mensahdesmond736@gmail.com" aria-label='Email'><FaEnvelope /></a>
                <a href="https://github.com/mensahdesmond736" aria-label='Github'><FaGithub /></a>
                <a href="https://linkedin.com/in/desmond-mensah-28a75736a" aria-label='LinkedIn'><FaLinkedin /></a>
                <a href="https://facebook.com/profile.php?id=100043634483162" aria-label='Facebook'><FaFacebook /></a>
                <a href="https://wa.me/233596501199" aria-label='WhatsApp'><FaWhatsapp /></a>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2026 Desmond Mensah. All rights reserved.</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer