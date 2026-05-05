import { Link } from 'react-router-dom'
import { Scissors, Mail, Phone, MapPin } from 'lucide-react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <Scissors size={24} />
              <span>AURA Style</span>
            </Link>
            <p className="footer-description">
              Revolutionizing sustainable fashion through AI-powered design intelligence and predictive analytics.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/domain">Domain</Link></li>
              <li><Link to="/milestones">Milestones</Link></li>
              <li><Link to="/documents">Documents</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Resources</h4>
            <ul>
              <li><Link to="/presentations">Presentations</Link></li>
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/contact-us">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Info</h4>
            <ul>
              <li>
                <Mail size={16} />
                <span>research@fashionai.edu</span>
              </li>
              <li>
                <Phone size={16} />
                <span>+94 11 234 5678</span>
              </li>
              <li>
                <MapPin size={16} />
                <span>Colombo, Sri Lanka</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 AURA Style. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
