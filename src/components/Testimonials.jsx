import { Star } from 'lucide-react';
import testimonialsData from '../data/testimonialsData';
import './Testimonials.css';

const Testimonials = () => {
  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <Star 
        key={i} 
        size={14}
        className={i < rating ? "star filled" : "star"} 
        fill={i < rating ? "currentColor" : "none"}
      />
    ));
  };

  // Duplicate the list for infinite scroll effect
  const displayData = [...testimonialsData, ...testimonialsData];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <p className="label">Kind Words</p>
          <h2 className="section-title">Customer <span className="text-accent">Stories</span></h2>
        </div>
      </div>

      <div className="testimonials-slider-container">
        <div className="testimonials-track">
          {displayData.map((item, index) => (
            <div key={`${item.id}-${index}`} className="testimonial-card">
              <div className="testimonial-rating">
                {renderStars(item.rating)}
              </div>
              <p className="testimonial-text">"{item.review}"</p>
              <div className="testimonial-user">
                <div className="user-avatar-placeholder"></div>
                <div className="user-info">
                  <h4 className="user-name">{item.name}</h4>
                  <p className="user-role">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
