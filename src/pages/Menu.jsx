import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../components/LanguageProvider';
import { useCart } from '../components/CartContext';
import { Plus, ShoppingBag, Check } from 'lucide-react';
import axios from 'axios';

const Menu = () => {
  const { lang, t } = useLanguage();
  const { addToCart, cartItems } = useCart();
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get('https://tasca-de-noticias-backend.onrender.com/api/menu');
        if (res.data && res.data.length > 0) {
          setItems(res.data);
        } else {
          throw new Error("Empty menu");
        }
      } catch (err) {
        console.error("Using fallback mock data");
        setItems([
          { _id: "1", name: "Polvo à Lagareiro", nameEn: "Lagareiro Style Octopus", description: "Polvo assado no forno com azeite, alho e batatas a murro.", descriptionEn: "Oven-roasted octopus with olive oil, garlic, and 'punched' potatoes.", price: 24.50, category: "Sea Food", image: "https://cdn.thefork.com/tf-lab/image/upload/w_500,h_500,c_fill,q_auto,f_auto,g_auto:subject/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/7f53b472-93f5-4baa-94e9-072e647d40fd.jpg" },
          { _id: "2", name: "Bacalhau à Brás", nameEn: "Bacalhau à Brás", description: "Bacalhau desfiado com batata palha, cebola e ovo.", descriptionEn: "Shredded cod with matchstick potatoes, onions, and eggs.", price: 18.00, category: "Sea Food", image: "https://cdn.thefork.com/tf-lab/image/upload/w_500,h_500,c_fill,q_auto,f_auto,g_auto:subject/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/e38ed9c0-cd83-49d3-bab5-c34067d921a7.jpg" },
          { _id: "3", name: "Pizza Tasca Especial", nameEn: "Tasca Special Pizza", description: "Molho de tomate, mozarela, presunto ibérico e rucula.", descriptionEn: "Tomato sauce, mozzarella, Iberian ham, and arugula.", price: 16.50, category: "Pizzas", image: "https://cdn.thefork.com/tf-lab/image/upload/w_500,h_500,c_fill,q_auto,f_auto,g_auto:subject/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/8646c04c-dab0-445c-8703-505cc2c54f63.jpg" },
          { _id: "4", name: "Arroz de Marisco", nameEn: "Seafood Rice", description: "Arroz caldoso com variados mariscos frescos.", descriptionEn: "Creamy rice with various fresh seafood.", price: 28.00, category: "Sea Food", image: "https://cdn.thefork.com/tf-lab/image/upload/w_1920,c_fill,q_auto,f_auto/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/907d3b7f-7950-4a32-b409-03ebc592edfc.jpg" },
          { _id: "5", name: "Pizza de Gambas e Alho", nameEn: "Shrimp and Garlic Pizza", description: "Piza com camarão fresco, alho e coentros.", descriptionEn: "Pizza with fresh shrimp, garlic, and cilantro.", price: 17.50, category: "Pizzas", image: "https://cdn.thefork.com/tf-lab/image/upload/w_1920,c_fill,q_auto,f_auto/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/dd6f923a-c1ca-4535-84c3-10b728f83c9a.jpg" },
          { _id: "6", name: "Ameijoas à Bulhão Pato", nameEn: "Bulhão Pato Style Clams", description: "Amêijoas frescas com azeite, alho e coentros.", descriptionEn: "Fresh clams with olive oil, garlic, and cilantro.", price: 15.00, category: "Sea Food", image: "https://cdn.thefork.com/tf-lab/image/upload/w_1920,c_fill,q_auto,f_auto/restaurant/b20c8dd8-b7f2-4e9e-90fa-a1fef298d372/f0f1d1ba-4193-4ddc-bb05-f78c4dd9a6e5.jpg" }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const handleAdd = (item) => {
    addToCart(item);
    setAddedId(item._id);
    setTimeout(() => setAddedId(null), 2000);
  };

  const filteredItems = category === 'all' 
    ? items 
    : items.filter(item => item.category.toLowerCase().includes(category.toLowerCase()));

  if (loading) return <div className="loading">Carregando... / Loading...</div>;

  return (
    <div className="menu-page">
      <header className="page-header">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {t('menu.title')}
          </motion.h1>
          <div className="categories">
            {['all', 'Sea Food', 'Pizzas'].map(cat => (
              <button 
                key={cat}
                className={category === (cat === 'all' ? 'all' : cat) ? 'active' : ''}
                onClick={() => setCategory(cat === 'all' ? 'all' : cat)}
              >
                {cat === 'all' ? t('menu.categories.all') : cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="container menu-grid">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div 
              layout
              key={item._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="menu-card"
            >
              <div className="card-image">
                <img src={item.image} alt={item.name} />
                <div className="category-tag">{item.category}</div>
              </div>
              <div className="card-info">
                <div className="card-header">
                  <h3>{lang === 'pt' ? item.name : item.nameEn}</h3>
                  <span className="price">€{item.price.toFixed(2)}</span>
                </div>
                <p>{lang === 'pt' ? item.description : item.descriptionEn}</p>
                <button 
                  className={`add-btn ${addedId === item._id ? 'added' : ''}`}
                  onClick={() => handleAdd(item)}
                >
                  {addedId === item._id ? <><Check size={18} /> {t('menu.added')}</> : <><Plus size={18} /> {t('menu.addToCart')}</>}
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {cartItems.length > 0 && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="cart-floating"
        >
          <div className="container">
            <div className="cart-bar">
              <div className="cart-summary">
                <ShoppingBag />
                <span>{cartItems.reduce((acc, i) => acc + i.quantity, 0)} items</span>
              </div>
              <div className="cart-total">
                <span>Total: €{cartItems.reduce((acc, i) => acc + (i.price * i.quantity), 0).toFixed(2)}</span>
                <Link to="/order" className="btn-checkout">{t('cart.checkout')}</Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <style jsx>{`
        .menu-page {
          padding-top: 8rem;
          padding-bottom: 10rem;
        }

        .page-header {
          text-align: center;
          margin-bottom: 5rem;
        }

        .page-header h1 {
          font-size: 4rem;
          margin-bottom: 2rem;
        }

        .categories {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .categories button {
          padding: 0.6rem 1.8rem;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--text-secondary);
          text-transform: uppercase;
          font-weight: 600;
          font-size: 0.85rem;
          letter-spacing: 1px;
          transition: var(--transition);
        }

        .categories button:hover, .categories button.active {
          border-color: var(--accent);
          color: var(--accent);
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2.5rem;
        }

        .menu-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border);
          overflow: hidden;
          transition: var(--transition);
        }

        .menu-card:hover {
          transform: translateY(-10px);
          border-color: var(--accent);
        }

        .card-image {
          height: 240px;
          position: relative;
        }

        .card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .category-tag {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: var(--accent);
          color: var(--bg-primary);
          padding: 0.3rem 0.8rem;
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
        }

        .card-info {
          padding: 2rem;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .card-header h3 {
          font-size: 1.4rem;
        }

        .price {
          color: var(--accent);
          font-weight: 700;
          font-size: 1.2rem;
        }

        .card-info p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 2rem;
          height: 3.2rem;
          overflow: hidden;
        }

        .add-btn {
          width: 100%;
          padding: 1rem;
          background: var(--bg-primary);
          border: 1px solid var(--border);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.8rem;
          font-weight: 600;
          transition: var(--transition);
        }

        .add-btn:hover, .add-btn.added {
          background: var(--accent);
          color: var(--bg-primary);
          border-color: var(--accent);
        }

        .cart-floating {
          position: fixed;
          bottom: 2rem;
          left: 0;
          width: 100%;
          z-index: 100;
        }

        .cart-bar {
          background: var(--accent);
          color: var(--bg-primary);
          padding: 1rem 2rem;
          border-radius: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .cart-summary {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-weight: 700;
        }

        .cart-total {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .cart-total span {
          font-weight: 800;
          font-size: 1.1rem;
        }

        .btn-checkout {
          background: var(--bg-primary);
          color: var(--text-primary);
          padding: 0.6rem 1.5rem;
          border-radius: 4px;
          font-weight: 700;
          text-transform: uppercase;
          font-size: 0.8rem;
          text-decoration: none;
        }

        .loading {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          font-family: var(--font-serif);
          color: var(--accent);
        }
      `}</style>
    </div>
  );
};

export default Menu;
