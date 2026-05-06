import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container hero-container">
        <div className="hero-content" data-aos="fade-right">
          <p className="label hero-label">Authentic Japanese Taste</p>
          <h1 className="display hero-title">Experience the Art of <span className="text-accent">Matcha</span></h1>
          <p className="hero-description">
            Discover the perfect balance of tradition and modern wellness in every sip. 
            Our premium grade matcha is sourced directly from Uji, Japan.
          </p>
          <div className="hero-cta">
            <Link to="/menu" className="btn-primary">Lihat Menu</Link>
            <a href="#contact" className="btn-outline">Hubungi Kami</a>
          </div>
        </div>
        <div className="hero-visual" data-aos="fade-left" data-aos-delay="200">
          <div className="hero-image-placeholder">
            {/* Image will be placed here */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
