import React from 'react';
import { useLanguage } from './LanguageProvider';
import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-info">
          <h3>TASCA DE NOTICIAS</h3>
          <p className="footer-tagline">Authentic Portuguese Gastronomy & Fado</p>
          <div className="social-links">
            <a href="#"><Instagram size={20} /></a>
            <a href="#"><Facebook size={20} /></a>
          </div>
        </div>

        <div className="footer-contact">
          <div className="contact-item">
            <MapPin size={18} className="icon" />
            <span>{t('footer.address')}</span>
          </div>
          <div className="contact-item">
            <Phone size={18} className="icon" />
            <span>{t('footer.phone')}</span>
          </div>
          <div className="contact-item">
            <Clock size={18} className="icon" />
            <span>{t('footer.hours')}</span>
          </div>
        </div>

        <div className="footer-reserve">
          <p>Managed via TheFork.pt</p>
          <a href="https://www.thefork.pt" target="_blank" rel="noopener noreferrer" className="fork-link">
            Book via TheFork
          </a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Tasca de Noticias. All rights reserved.</p>
      </div>

      <style jsx>{`
        .footer {
          background: var(--bg-secondary);
          padding: 5rem 0 2rem;
          border-top: 1px solid var(--border);
          margin-top: 5rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 4rem;
          margin-bottom: 4rem;
        }

        .footer-info h3 {
          margin-bottom: 1rem;
          letter-spacing: 2px;
        }

        .footer-tagline {
          color: var(--text-secondary);
          font-style: italic;
          margin-bottom: 1.5rem;
        }

        .social-links {
          display: flex;
          gap: 1.5rem;
        }

        .social-links a {
          color: var(--text-secondary);
          transition: var(--transition);
        }

        .social-links a:hover {
          color: var(--accent);
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.2rem;
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .contact-item .icon {
          color: var(--accent);
        }

        .footer-reserve p {
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .fork-link {
          display: inline-block;
          padding: 0.8rem 1.5rem;
          border: 1px solid var(--accent);
          color: var(--accent);
          font-weight: 600;
          transition: var(--transition);
        }

        .fork-link:hover {
          background: var(--accent);
          color: var(--bg-primary);
        }

        .footer-bottom {
          text-align: center;
          padding-top: 2rem;
          border-top: 1px solid var(--border);
          color: var(--text-secondary);
          font-size: 0.85rem;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
