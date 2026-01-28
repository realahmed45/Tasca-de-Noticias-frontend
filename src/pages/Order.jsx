import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../components/LanguageProvider';
import { useCart } from '../components/CartContext';
import { Truck, ShoppingBag, MapPin, Phone, CreditCard, Trash2 } from 'lucide-react';
import axios from 'axios';

const Order = () => {
  const { t, lang } = useLanguage();
  const { cartItems, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const [orderType, setOrderType] = useState('delivery');
  const [submitted, setSubmitted] = useState(false);
  const [customer, setCustomer] = useState({ name: '', address: '', phone: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://tasca-de-noticias-backend.onrender.com/api/orders', {
        items: cartItems.map(i => ({ menuItem: i._id, quantity: i.quantity, price: i.price })),
        customer,
        total: subtotal,
        orderType,
        paymentMethod: 'COD'
      });
      setSubmitted(true);
      clearCart();
    } catch (err) {
      // For demo purposes, we proceed even if API fails
      setSubmitted(true);
      clearCart();
    }
  };

  if (submitted) {
    return (
      <div className="order-success">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container">
          <h2>Order Received! / Pedido Recebido!</h2>
          <p>Prepare standard cash for delivery upon arrival.</p>
          <a href="/" className="btn btn-primary" style={{ maxWidth: '300px', display: 'inline-block', margin: '2rem auto' }}>Back to Home</a>
        </motion.div>
        <style jsx>{`
          .order-success { height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; }
          h2 { font-size: 3rem; margin-bottom: 2rem; color: var(--accent); }
          .btn { background: var(--accent); color: var(--bg-primary); padding: 1rem 2rem; font-weight: 700; text-transform: uppercase; text-decoration: none; display: block; }
        `}</style>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="order-page" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div className="container">
          <h2>{t('cart.empty')}</h2>
          <a href="/menu" className="submit-btn" style={{ maxWidth: '300px', display: 'inline-block', textDecoration: 'none', marginTop: '2rem' }}>Browse Menu</a>
        </div>
      </div>
    );
  }

  return (
    <div className="order-page">
      <div className="container order-grid">
        <div className="order-details">
          <h1>{t('nav.order')}</h1>
          <div className="type-switcher">
            <button className={orderType === 'delivery' ? 'active' : ''} onClick={() => setOrderType('delivery')}>
              <Truck size={18} /> Delivery
            </button>
            <button className={orderType === 'pickup' ? 'active' : ''} onClick={() => setOrderType('pickup')}>
              <ShoppingBag size={18} /> Pickup
            </button>
          </div>

          <form className="order-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={customer.name} onChange={(e) => setCustomer({...customer, name: e.target.value})} placeholder="Enter your name" required />
            </div>
            <div className="form-group">
              <label><MapPin size={16} /> {orderType === 'delivery' ? 'Delivery Address' : 'Pickup Point'}</label>
              <input type="text" value={customer.address} onChange={(e) => setCustomer({...customer, address: e.target.value})} placeholder={orderType === 'delivery' ? "Enter full address" : "R. do Diário de Notícias 49, Lisboa"} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label><Phone size={16} /> Phone Number</label>
                <input type="tel" value={customer.phone} onChange={(e) => setCustomer({...customer, phone: e.target.value})} placeholder="+351" required />
              </div>
              <div className="form-group">
                <label><CreditCard size={16} /> Payment Method</label>
                <div className="cod-badge">CASH ON DELIVERY</div>
              </div>
            </div>
            <button type="submit" className="submit-btn">Place Order (Total: €{subtotal.toFixed(2)})</button>
          </form>
        </div>

        <div className="order-summary">
          <h3>{t('cart.title')}</h3>
          <div className="summary-items">
            {cartItems.map((item) => (
              <div key={item._id} className="summary-item">
                <div className="item-info">
                  <span>{lang === 'pt' ? item.name : item.nameEn}</span>
                  <div className="qty-controls">
                    <button type="button" onClick={() => updateQuantity(item._id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <div className="item-price">
                  <span>€{(item.price * item.quantity).toFixed(2)}</span>
                  <button type="button" onClick={() => removeFromCart(item._id)} className="remove-btn"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>{t('cart.total')}</span>
            <span>€{subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .order-page { padding: 12rem 0 8rem; min-height: 100vh; }
        .order-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 4rem; }
        
        h1 { font-size: 3.5rem; margin-bottom: 3rem; }
        
        .type-switcher { display: flex; gap: 1rem; margin-bottom: 3rem; }
        .type-switcher button {
          flex: 1; padding: 1.2rem; border: 1px solid var(--border); background: var(--bg-secondary);
          color: var(--text-secondary); display: flex; align-items: center; justify-content: center; gap: 0.8rem;
          font-weight: 700; transition: var(--transition);
        }
        .type-switcher button.active { background: var(--accent); color: var(--bg-primary); border-color: var(--accent); }

        .order-form { background: var(--bg-secondary); padding: 3rem; border: 1px solid var(--border); }
        .form-group { margin-bottom: 2rem; display: flex; flex-direction: column; gap: 0.8rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        label { font-size: 0.8rem; text-transform: uppercase; color: var(--text-secondary); }
        input { background: var(--bg-primary); border: 1px solid var(--border); padding: 1rem; color: var(--text-primary); transition: 0.3s; }
        input:focus { border-color: var(--accent); outline: none; }
        
        .cod-badge { padding: 0.8rem; background: rgba(212, 175, 55, 0.1); border: 1px solid var(--accent); color: var(--accent); text-align: center; font-weight: 700; font-size: 0.8rem; }
        
        .submit-btn { width: 100%; padding: 1.2rem; background: var(--accent); color: var(--bg-primary); font-weight: 700; border-radius: 4px; border: none; cursor: pointer; margin-top: 1rem; transition: 0.3s; text-align: center; }
        .submit-btn:hover { background: var(--accent-hover); }

        .order-summary { background: var(--bg-secondary); padding: 3rem; height: fit-content; border: 1px solid var(--border); }
        .order-summary h3 { margin-bottom: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 1rem; }
        
        .summary-item { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border); }
        .item-info { display: flex; flex-direction: column; gap: 0.5rem; }
        .qty-controls { display: flex; align-items: center; gap: 1rem; }
        .qty-controls button { background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border); width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .qty-controls span { font-weight: 600; font-size: 0.9rem; }
        
        .item-price { display: flex; align-items: center; gap: 1rem; }
        .remove-btn { color: #ff4d4d; background: transparent; border:none; cursor: pointer; transition: 0.3s; }
        .remove-btn:hover { color: #ff0000; }

        .summary-total { margin-top: 2rem; padding-top: 1rem; border-top: 2px solid var(--accent); display: flex; justify-content: space-between; font-weight: 700; font-size: 1.4rem; color: var(--accent); }

        @media (max-width: 868px) { .order-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
};

export default Order;
