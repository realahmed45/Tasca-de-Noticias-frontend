import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from './LanguageProvider';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { lang, t, toggleLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.menu'), path: '/menu' },
    { name: t('nav.reservation'), path: '/reservation' },
    { name: t('nav.order'), path: '/order' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <Link to="/" className="logo">
          TASCA DE <span>NOTICIAS</span>
        </Link>

        {/* Desktop Nav */}
        <div className="desktop-links">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={location.pathname === link.path ? 'active' : ''}
            >
              {link.name}
            </Link>
          ))}
          <button onClick={toggleLang} className="lang-toggle">
            <Globe size={18} />
            <span>{lang.toUpperCase()}</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="mobile-actions">
          <button onClick={toggleLang} className="lang-toggle mobile-lang">
            {lang.toUpperCase()}
          </button>
          <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-menu"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                onClick={() => setIsOpen(false)}
                className={location.pathname === link.path ? 'active' : ''}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: var(--transition);
        }

        .navbar.scrolled {
          background: rgba(10, 10, 12, 0.95);
          backdrop-filter: blur(10px);
          padding: 1rem 0;
          border-bottom: 1px solid var(--border);
        }

        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: 2px;
          color: var(--text-primary);
        }

        .logo span {
          color: var(--accent);
        }

        .desktop-links {
          display: flex;
          align-items: center;
          gap: 2.5rem;
        }

        .desktop-links a {
          font-size: 0.9rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-secondary);
          transition: var(--transition);
        }

        .desktop-links a:hover, .desktop-links a.active {
          color: var(--accent);
        }

        .lang-toggle {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          color: var(--accent);
          border: 1px solid var(--accent);
          padding: 0.4rem 0.8rem;
          border-radius: 4px;
          font-size: 0.8rem;
          font-weight: 600;
          transition: var(--transition);
        }

        .lang-toggle:hover {
          background: var(--accent);
          color: var(--bg-primary);
        }

        .mobile-actions {
          display: none;
          align-items: center;
          gap: 1rem;
        }

        .menu-toggle {
          background: transparent;
          color: var(--text-primary);
        }

        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background: var(--bg-secondary);
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          border-bottom: 1px solid var(--border);
        }

        @media (max-width: 768px) {
          .desktop-links {
            display: none;
          }
          .mobile-actions {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
