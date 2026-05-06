import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isHomePage) return;

    const sectionIds = ['hero', 'about', 'menu-preview', 'gallery', 'testimonials', 'contact'];
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Detect section when it's in the middle of the screen
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [isHomePage]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const getNavLinkClass = (id) => {
    return activeSection === id ? 'active' : '';
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" aria-label="Matcha Cafe Home">
          <span className="logo-text">Matcha</span>
          <span className="logo-subtext">Cafe</span>
        </Link>

        <div className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
          {isHomePage ? (
            <>
              <a href="#hero" className={getNavLinkClass('hero')} onClick={() => setIsMenuOpen(false)}>Beranda</a>
              <a href="#about" className={getNavLinkClass('about')} onClick={() => setIsMenuOpen(false)}>Tentang</a>
              <a href="#menu-preview" className={getNavLinkClass('menu-preview')} onClick={() => setIsMenuOpen(false)}>Menu</a>
              <a href="#gallery" className={getNavLinkClass('gallery')} onClick={() => setIsMenuOpen(false)}>Galeri</a>
              <a href="#testimonials" className={getNavLinkClass('testimonials')} onClick={() => setIsMenuOpen(false)}>Testimoni</a>
              <a href="#contact" className={getNavLinkClass('contact')} onClick={() => setIsMenuOpen(false)}>Kontak</a>
            </>
          ) : (
            <Link to="/" onClick={() => setIsMenuOpen(false)}>Beranda</Link>
          )}
          <Link to="/menu" className="btn-primary-sm" onClick={() => setIsMenuOpen(false)}>Daftar Menu</Link>
        </div>

        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
