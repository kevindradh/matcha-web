import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="logo-text">Matcha</span>
            <span className="logo-subtext">Cafe</span>
          </Link>
          <p className="footer-tagline">
            Menghadirkan ketenangan dalam setiap seduhan matcha premium untuk keseimbangan hidup Anda.
          </p>
          <div className="social-links">
            <a href="#" className="social-icon">Instagram</a>
            <a href="#" className="social-icon">TikTok</a>
            <a href="#" className="social-icon">Twitter</a>
          </div>
        </div>

        <div className="footer-nav">
          <h4 className="footer-title">Navigasi</h4>
          <ul>
            <li><a href="#about">Tentang Kami</a></li>
            <li><a href="#menu-preview">Menu Unggulan</a></li>
            <li><a href="#gallery">Galeri Foto</a></li>
            <li><a href="#contact">Kontak Kami</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4 className="footer-title">Kontak</h4>
          <p>Jl. Matcha No. 123, Kebayoran Baru, Jakarta Selatan</p>
          <p>+62 812 3456 7890</p>
          <p>hello@matchacafe.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Matcha Cafe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
