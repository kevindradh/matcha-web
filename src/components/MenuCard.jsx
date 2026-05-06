import { Plus } from 'lucide-react';
import './MenuCard.css';

const MenuCard = ({ item, variant = 'default' }) => {
  return (
    <div className={`menu-card ${variant}`}>
      <div className="menu-card-image">
        <div className="image-placeholder"></div>
        <img 
          src={item.image} 
          alt={item.name} 
          className="menu-img"
          loading="lazy" 
          decoding="async" 
        />
        <span className="menu-category label">{item.category}</span>
      </div>
      <div className="menu-card-content">
        <h3 className="menu-name">{item.name}</h3>
        <p className="menu-description">{item.description}</p>
        <div className="menu-footer">
          <span className="menu-price">Rp {item.price.toLocaleString('id-ID')}</span>
          <button className="btn-icon" aria-label={`Tambah ${item.name} ke pesanan`}>
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
