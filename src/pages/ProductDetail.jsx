import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Star, ArrowLeft, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '10rem 2rem' }}>
        <h1>Product Not Found</h1>
        <button className="btn-primary" onClick={() => navigate('/shop')}>Back to Shop</button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 2rem' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ background: 'transparent', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}
      >
        <ArrowLeft size={18} /> Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem' }}>
        {/* Product Image */}
        <div className="glass-card" style={{ padding: '1rem', borderRadius: '16px', overflow: 'hidden' }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', height: 'auto', borderRadius: '8px', objectFit: 'cover' }} 
          />
        </div>

        {/* Product Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              {product.category}
            </span>
            <h1 style={{ fontSize: '3.5rem', marginTop: '0.5rem', lineHeight: 1.1 }}>{product.name}</h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#fbbf24' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "#fbbf24" : "transparent"} stroke={i < Math.floor(product.rating) ? "none" : "#fbbf24"} />
              ))}
            </div>
            <span style={{ color: 'var(--text-muted)' }}>{product.rating} ({product.reviews} reviews)</span>
          </div>

          <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)' }}>
            ${product.price.toFixed(2)}
          </div>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button 
              className="btn-primary" 
              style={{ flex: 1, padding: '1.25rem', justifyContent: 'center', fontSize: '1.1rem' }}
              onClick={() => addToCart(product)}
            >
              <ShoppingCart size={22} /> Add to Cart
            </button>
          </div>

          <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
              <Truck size={24} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '0.8rem', fontWeight: 500 }}>Free Shipping</p>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
              <RefreshCcw size={24} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '0.8rem', fontWeight: 500 }}>30-Day Returns</p>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
              <ShieldCheck size={24} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '0.8rem', fontWeight: 500 }}>2 Year Warranty</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
