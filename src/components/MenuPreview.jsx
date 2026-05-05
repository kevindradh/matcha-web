import { Link } from 'react-router-dom';
import MenuCard from './MenuCard';
import menuData from '../data/menuData';
import './MenuPreview.css';

const MenuPreview = () => {
  const featuredMenu = menuData.filter(item => item.isFeatured);

  return (
    <section id="menu-preview" className="menu-preview">
      <div className="container">
        <div className="section-header">
          <p className="label">Specially Crafted</p>
          <h2 className="section-title">Featured <span className="text-accent">Menu</span></h2>
        </div>
        
        <div className="menu-grid">
          {featuredMenu.map(item => (
            <MenuCard key={item.id} item={item} variant="featured" />
          ))}
        </div>

        <div className="section-footer">
          <Link to="/menu" className="btn-outline">Lihat Semua Menu</Link>
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;
