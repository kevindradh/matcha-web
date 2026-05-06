import galleryData from '../data/galleryData';
import './Gallery.css';

const Gallery = () => {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="section-header">
          <p className="label">Visual Journey</p>
          <h2 className="section-title">Our <span className="text-accent">Gallery</span></h2>
          <p className="section-description">
            Intip suasana tenang dan keindahan setiap sajian matcha kami.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryData.map((item) => (
            <div key={item.id} className={`gallery-item ${item.gridClass}`}>
              <div className="gallery-image-wrapper">
                <div className="gallery-placeholder"></div>
                <img 
                  src={item.src} 
                  alt={item.alt} 
                  className="gallery-img" 
                  loading="lazy" 
                  decoding="async" 
                />
                <div className="gallery-overlay">
                  <span className="gallery-category label">{item.category}</span>
                  <p className="gallery-caption">{item.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
