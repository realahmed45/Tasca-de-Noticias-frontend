import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../components/LanguageProvider';
import { ArrowRight, Music, Utensils, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const { t } = useLanguage();

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <motion.div 
          className="container hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            {t('hero.title')}
          </motion.h1>
          <p className="hero-subtitle">{t('hero.subtitle')}</p>
          <div className="hero-btns">
            <Link to="/reservation" className="btn btn-primary">
              {t('hero.cta')} <ArrowRight size={18} />
            </Link>
            <Link to="/menu" className="btn btn-outline">
              {t('nav.menu')}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Fado Experience */}
      <section className="fado-section">
        <div className="container fado-grid">
          <motion.div 
            className="fado-image"
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1 }}
          >
            <img src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweokRyu_GW-xgZUE7qj3C7DK1u853A0Cc57EJ_5Ka87yFzDLuTZImJfqCmUrWgIUuhq7OrNkf-1CKUqKz4BKG12VHbyq7HFHWgxdPoIfB3uy0qlLstscWE7PvM6GhxOWEfws-T8cr7RU59k=w243-h244-n-k-no-nu" alt="Fado Performance" />
          </motion.div>
          
          <motion.div 
            className="fado-text"
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="fado-badge">
              <Music size={16} /> LIVE PERFORMANCE
            </div>
            <h2>{t('fado.title')}</h2>
            <p className="description">{t('fado.desc')}</p>
            <p className="schedule">{t('fado.sessions')}</p>
            <div className="fado-features">
              <div className="feature">
                <Star size={20} className="icon" />
                <span>Authentic Lisbon Experience</span>
              </div>
              <div className="feature">
                <Utensils size={20} className="icon" />
                <span>Traditional Cuisine</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="quote-section">
        <div className="container">
          <motion.div 
            className="quote-card"
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 50 }}
          >
            <p>"Typical Portuguese restaurant with Fado live music. A true gem in the heart of Lisbon."</p>
            <span>— From Tasca de Noticias</span>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        .hero {
          height: 100vh;
          background-image: url('https://cdn.thefork.com/tf-lab/image/upload/w_1920,c_fill,q_auto,f_auto/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/414bae4b-8afe-4437-a420-7c27294a069f.jpg');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          position: relative;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(10, 10, 12, 0.9), rgba(10, 10, 12, 0.4));
        }

        .hero-content {
          position: relative;
          z-index: 10;
        }

        .hero h1 {
          font-size: clamp(3rem, 10vw, 6rem);
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }

        .hero-subtitle {
          font-size: 1.2rem;
          color: var(--text-secondary);
          margin-bottom: 3rem;
          max-width: 600px;
          letter-spacing: 1px;
        }

        .hero-btns {
          display: flex;
          gap: 1.5rem;
        }

        .btn {
          padding: 1rem 2rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          transition: var(--transition);
        }

        .btn-primary {
          background: var(--accent);
          color: var(--bg-primary);
        }

        .btn-primary:hover {
          background: var(--accent-hover);
          transform: translateY(-2px);
        }

        .btn-outline {
          border: 1px solid var(--text-primary);
          color: var(--text-primary);
        }

        .btn-outline:hover {
          background: var(--text-primary);
          color: var(--bg-primary);
          transform: translateY(-2px);
        }

        .fado-section {
          padding: 10rem 0;
        }

        .fado-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 6rem;
          align-items: center;
        }

        .fado-image img {
          width: 100%;
          border-radius: 4px;
          box-shadow: 20px 20px 0 var(--accent);
        }

        .fado-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--accent);
          font-weight: 700;
          letter-spacing: 2px;
          font-size: 0.8rem;
          margin-bottom: 1.5rem;
        }

        .fado-text h2 {
          font-size: 3.5rem;
          margin-bottom: 2rem;
        }

        .description {
          font-size: 1.15rem;
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .schedule {
          font-style: italic;
          color: var(--accent);
          margin-bottom: 2.5rem;
        }

        .fado-features {
          display: grid;
          gap: 1.5rem;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-weight: 500;
        }

        .feature .icon {
          color: var(--accent);
        }

        .quote-section {
          padding: 8rem 0;
          background: var(--bg-secondary);
        }

        .quote-card {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }

        .quote-card p {
          font-family: var(--font-serif);
          font-size: 2.5rem;
          font-style: italic;
          line-height: 1.4;
          margin-bottom: 2rem;
        }

        .quote-card span {
          color: var(--accent);
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        @media (max-width: 968px) {
          .fado-grid {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
          .fado-image {
            order: 2;
          }
          .fado-text h2 {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
