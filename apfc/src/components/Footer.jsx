import './Footer.css'

export default function Footer() {
  return (
    <footer className="apfc-footer" id="contact">
      <div className="footer-top">
        <div className="footer-clinic">
          <a className="footer-brand" href="#home" aria-label="APFC home">APFC<span>.</span></a>
          <p>Advanced Physiotherapy and Fitness Care</p>
          <p>Joydebpur, Gazipur, Bangladesh</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#about">About APFC</a>
          <a href="#services">Our services</a>
          <a href="#conditions">Conditions we treat</a>
          <a href="#specialists">Our specialists</a>
        </nav>
        <div className="footer-contact">
          <p>Get in touch</p>
          <a href="mailto:apfc.gazipur@gmail.com">apfc.gazipur@gmail.com</a>
          <a href="https://www.google.com/maps/search/?api=1&query=Advanced+Physiotherapy+and+Fitness+Care+Joydebpur+Gazipur" target="_blank" rel="noopener noreferrer">Find us on Google Maps ↗</a>
        </div>
      </div>
      <div className="footer-bottom"><small>© {new Date().getFullYear()} APFC. All rights reserved.</small><a href="#home">Back to top ↑</a></div>
    </footer>
  )
}
