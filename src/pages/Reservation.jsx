import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../components/LanguageProvider';
import { Calendar, Users, Clock, Mail, Phone, User } from 'lucide-react';

const Reservation = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="reservation-success">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="container success-content"
        >
          <h2>Obrigado! / Thank You!</h2>
          <p>Sua reserva foi recebida. Entraremos em contacto em breve.</p>
          <p>Your reservation has been received. We will contact you shortly.</p>
          <button onClick={() => setSubmitted(false)} className="btn btn-primary">
            Back to Home
          </button>
        </motion.div>
        <style jsx>{`
          .reservation-success {
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
          }
          .success-content h2 { font-size: 3rem; margin-bottom: 2rem; }
          .success-content p { color: var(--text-secondary); margin-bottom: 1rem; }
          .btn { margin-top: 2rem; }
        `}</style>
      </div>
    );
  }

  return (
    <div className="reservation-page">
      <div className="container res-grid">
        <motion.div 
          className="res-info"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1>{t('reservation.title')}</h1>
          <p>Junte-se a nós para uma noite inesquecível de gastronomia e Fado.</p>
          <div className="res-details">
            <div className="detail">
              <Calendar size={20} /> <span>Wednesday - Tuesday</span>
            </div>
            <div className="detail">
              <Clock size={20} /> <span>16:00 - 02:00</span>
            </div>
            <div className="detail">
              <Phone size={20} /> <span>+351 935 356 409</span>
            </div>
          </div>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="res-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label><User size={16} /> {t('reservation.name')}</label>
            <input type="text" required placeholder="John Doe" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label><Mail size={16} /> {t('reservation.email')}</label>
              <input type="email" required placeholder="john@example.com" />
            </div>
            <div className="form-group">
              <label><Phone size={16} /> {t('reservation.phone')}</label>
              <input type="tel" required placeholder="+351 000 000 000" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label><Calendar size={16} /> {t('reservation.date')}</label>
              <input type="date" required />
            </div>
            <div className="form-group">
              <label><Clock size={16} /> {t('reservation.time')}</label>
              <input type="time" required />
            </div>
            <div className="form-group">
              <label><Users size={16} /> {t('reservation.guests')}</label>
              <input type="number" min="1" max="20" defaultValue="2" required />
            </div>
          </div>
          <button type="submit" className="submit-btn">{t('reservation.submit')}</button>
        </motion.form>
      </div>

      <style jsx>{`
        .reservation-page {
          padding: 12rem 0 8rem;
          min-height: 100vh;
          background: linear-gradient(rgba(10, 10, 12, 0.8), rgba(10, 10, 12, 0.8)), url('https://cdn.thefork.com/tf-lab/image/upload/w_1920,c_fill,q_auto,f_auto/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/dd6f923a-c1ca-4535-84c3-10b728f83c9a.jpg');
          background-size: cover;
          background-position: center;
        }

        .res-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 6rem;
          align-items: center;
        }

        .res-info h1 { font-size: 4rem; margin-bottom: 2rem; }
        .res-info p { font-size: 1.2rem; color: var(--text-secondary); margin-bottom: 3rem; }

        .res-details { display: grid; gap: 1.5rem; }
        .detail { display: flex; align-items: center; gap: 1rem; color: var(--accent); font-weight: 500; }

        .res-form {
          background: rgba(20, 20, 22, 0.8);
          backdrop-filter: blur(20px);
          padding: 3.5rem;
          border: 1px solid var(--border);
          border-radius: 4px;
        }

        .form-group { margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.8rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        
        label { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1px; color: var(--text-secondary); display: flex; align-items: center; gap: 0.5rem; }
        
        input {
          background: var(--bg-primary);
          border: 1px solid var(--border);
          padding: 1rem;
          color: var(--text-primary);
          font-family: inherit;
          transition: var(--transition);
        }

        input:focus { border-color: var(--accent); outline: none; }

        .submit-btn {
          width: 100%;
          padding: 1.2rem;
          background: var(--accent);
          color: var(--bg-primary);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-top: 2rem;
          transition: var(--transition);
        }

        .submit-btn:hover { background: var(--accent-hover); transform: translateY(-2px); }

        @media (max-width: 968px) {
          .res-grid { grid-template-columns: 1fr; gap: 4rem; }
          .res-form { padding: 2rem; }
        }
      `}</style>
    </div>
  );
};

export default Reservation;
