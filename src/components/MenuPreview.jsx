import { Link } from 'react-router-dom';
import MenuCard from './MenuCard';
import menuData from '../data/menuData';
import './MenuPreview.css';

const MenuPreview = () => {
  const featuredMenu = menuData.filter(item => item.isFeatured);

  return (
    <section id="menu-preview" className="menu-preview">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <p className="label">Specially Crafted</p>
          <h2 className="section-title">Featured <span className="text-accent">Menu</span></h2>
        </div>
        
        <div className="menu-grid">
          {featuredMenu.map((item, index) => (
            <div key={item.id} data-aos="fade-up" data-aos-delay={index * 100}>
              <MenuCard item={item} variant="featured" />
            </div>
          ))}
        </div>

        <div className="section-footer" data-aos="fade-up">
          <Link to="/menu" className="btn-outline">Lihat Semua Menu</Link>
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;
