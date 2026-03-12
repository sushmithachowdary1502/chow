import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="glass-card animate-fade" style={{ 
      padding: '1rem', 
      overflow: 'hidden',
      transition: 'var(--transition)',
      cursor: 'pointer'
    }} onClick={() => navigate(`/product/${product.id}`)}>
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '8px', marginBottom: '1rem' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{ width: '100%', height: '250px', objectFit: 'cover', transition: 'var(--transition)' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        <div style={{ 
          position: 'absolute', 
          top: '10px', 
          right: '10px', 
          background: 'var(--glass)', 
          padding: '0.25rem 0.5rem', 
          borderRadius: '4px',
          fontSize: '0.8rem',
          backdropFilter: 'blur(5px)'
        }}>
          {product.category}
        </div>
      </div>
      
      <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>{product.name}</h3>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#fbbf24' }}>
        <Star size={16} fill="#fbbf24" />
        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{product.rating} ({product.reviews} reviews)</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>${product.price.toFixed(2)}</span>
        <button 
          className="btn-primary" 
          style={{ padding: '0.5rem', borderRadius: '50%' }}
          onClick={handleAddToCart}
        >
          <ShoppingCart size={20} />
        </button>
      </div>

      {showToast && (
        <div style={{ 
          position: 'absolute', 
          bottom: '20px', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          background: 'var(--primary)', 
          color: 'white', 
          padding: '0.5rem 1rem', 
          borderRadius: '20px', 
          fontSize: '0.8rem', 
          fontWeight: 600,
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          zIndex: 10,
          pointerEvents: 'none'
        }} className="animate-fade">
          Added to cart!
        </div>
      )}
    </div>
  );
};

export default ProductCard;
