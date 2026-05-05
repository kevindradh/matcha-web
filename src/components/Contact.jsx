import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container contact-container">
        <div className="contact-info">
          <p className="label">Get in Touch</p>
          <h2 className="section-title">Visit Our <span className="text-accent">Sanctuary</span></h2>
          <p className="contact-description">
            Kami menunggu kehadiran Anda untuk menikmati ketenangan dalam setiap seduhan matcha.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-icon"><MapPin size={20} /></span>
              <div>
                <h4 className="contact-label">Address</h4>
                <p className="contact-text">Jl. Matcha No. 123, Kebayoran Baru, Jakarta Selatan</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon"><Phone size={20} /></span>
              <div>
                <h4 className="contact-label">Phone</h4>
                <p className="contact-text">+62 812 3456 7890</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon"><Mail size={20} /></span>
              <div>
                <h4 className="contact-label">Email</h4>
                <p className="contact-text">hello@matchacafe.com</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon"><Clock size={20} /></span>
              <div>
                <h4 className="contact-label">Opening Hours</h4>
                <p className="contact-text">Senin - Minggu: 09:00 - 21:00</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name" className="label">Full Name</label>
              <input type="text" id="name" placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email" className="label">Email Address</label>
              <input type="email" id="email" placeholder="Your email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message" className="label">Message</label>
              <textarea id="message" rows="5" placeholder="How can we help you?" required></textarea>
            </div>
            <button type="submit" className="btn-primary w-full">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
