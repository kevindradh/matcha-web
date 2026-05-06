import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container contact-container">
        <div className="contact-info" data-aos="fade-right">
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

        <div className="contact-map-container" data-aos="fade-left">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.273673516641!2d106.80414341113658!3d-6.227602493734914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14f647990d9%3A0x6b1f2f01f4c7818e!2sSenayan%20City!5e0!3m2!1sid!2sid!4v1715012345678!5m2!1sid!2sid" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Matcha Cafe Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
