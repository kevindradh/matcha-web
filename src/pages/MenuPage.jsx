import { useState } from 'react';
import { Search } from 'lucide-react';
import menuData from '../data/menuData';
import MenuCard from '../components/MenuCard';
import './MenuPage.css';

const MenuPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(menuData.map(item => item.category))];

  const filteredMenu = menuData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="menu-page">
      <header className="menu-page-header">
        <div className="container">
          <h1 className="display">Our Full <span className="text-accent">Menu</span></h1>
          <p className="menu-page-subtitle">Jelajahi kelezatan setiap varian matcha kami yang dikurasi dengan sepenuh hati.</p>
        </div>
      </header>

      <section className="menu-filters-section">
        <div className="container">
          <div className="menu-controls">
            <div className="search-bar">
              <span className="search-icon"><Search size={20} /></span>
              <input 
                type="text" 
                placeholder="Cari menu favoritmu..." 
                aria-label="Cari menu"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="category-filters" role="group" aria-label="Filter menu berdasarkan kategori">
              {categories.map(category => (
                <button 
                  key={category}
                  className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="results-count">
            Menampilkan {filteredMenu.length} menu
          </div>

          <div className="menu-grid">
            {filteredMenu.length > 0 ? (
              filteredMenu.map(item => (
                <MenuCard key={item.id} item={item} variant="outline" />
              ))
            ) : (
              <div className="no-results">
                <h3>Maaf, menu tidak ditemukan.</h3>
                <p>Coba gunakan kata kunci lain atau reset filter.</p>
                <button className="btn-outline" onClick={() => {setSearchTerm(''); setActiveCategory('All');}}>Reset</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MenuPage;
