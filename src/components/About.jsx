import { Leaf, Sprout, Sparkles } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container about-container">
        <div className="about-visual" data-aos="fade-right">
          <div className="about-image-stack">
            <div className="about-image-placeholder main-img"></div>
            <div className="about-image-placeholder sub-img"></div>
          </div>
        </div>
        <div className="about-content" data-aos="fade-left">
          <p className="label about-label">Our Story</p>
          <h2 className="about-title">A Journey of Pure <span className="text-accent">Matcha</span></h2>
          <p className="about-description">
            Berawal dari kecintaan kami pada tradisi teh Jepang, kami menghadirkan 
            kualitas matcha terbaik langsung ke cangkir Anda. Setiap helai daun teh 
            dipilih dengan hati-hati untuk memastikan rasa yang autentik dan manfaat yang maksimal.
          </p>
          <div className="about-features">
            <div className="feature-item" data-aos="fade-up" data-aos-delay="100">
              <span className="feature-icon"><Sprout size={24} /></span>
              <div>
                <h4 className="feature-name">Premium Grade</h4>
                <p className="feature-text">Hanya menggunakan matcha kualitas tertinggi dari Uji, Jepang.</p>
              </div>
            </div>
            <div className="feature-item" data-aos="fade-up" data-aos-delay="200">
              <span className="feature-icon"><Leaf size={24} /></span>
              <div>
                <h4 className="feature-name">100% Organic</h4>
                <p className="feature-text">Bahan-bahan alami tanpa tambahan pewarna atau perasa buatan.</p>
              </div>
            </div>
            <div className="feature-item" data-aos="fade-up" data-aos-delay="300">
              <span className="feature-icon"><Sparkles size={24} /></span>
              <div>
                <h4 className="feature-name">Original Recipe</h4>
                <p className="feature-text">Resep unik yang menyeimbangkan rasa pahit dan manis yang pas.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
