import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ChevronRight, CreditCard, Truck, CheckCircle, ArrowLeft } from 'lucide-react';

const Checkout = () => {
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Confirmation
  const { cart, totalPrice, clearCart } = useCart();
  const { addOrder } = useAuth();
  const navigate = useNavigate();

  const [shippingData, setShippingData] = useState({
    name: '',
    address: '',
    city: '',
    zip: '',
    email: ''
  });
  const [error, setError] = useState('');

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (shippingData.zip.length < 5) {
      setError('Please enter a valid ZIP code');
      return;
    }

    setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Simulate simple card validation
    const cardNum = e.target.elements[0].value;
    if (cardNum.replace(/\s/g, '').length < 16) {
      setError('Please enter a valid 16-digit card number');
      return;
    }
    
    // Simulate order data
    const newOrder = {
      id: Math.floor(Math.random() * 900000) + 100000,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      total: totalPrice,
      items: cart
    };

    addOrder(newOrder);
    setStep(3);
    clearCart();
  };

  if (cart.length === 0 && step !== 3) {
    navigate('/shop');
    return null;
  }

  return (
    <div className="container" style={{ padding: '4rem 2rem' }}>
      {/* Progress Bar */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: step >= 1 ? 1 : 0.5 }}>
          <div style={{ 
            width: '32px', height: '32px', borderRadius: '50%', background: step >= 1 ? 'var(--primary)' : 'var(--bg-card)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 
          }}>1</div>
          <span style={{ fontWeight: step === 1 ? 700 : 400 }}>Shipping</span>
        </div>
        <div style={{ width: '60px', height: '2px', background: 'var(--border)', margin: '0 1rem', alignSelf: 'center' }}></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: step >= 2 ? 1 : 0.5 }}>
          <div style={{ 
            width: '32px', height: '32px', borderRadius: '50%', background: step >= 2 ? 'var(--primary)' : 'var(--bg-card)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 
          }}>2</div>
          <span style={{ fontWeight: step === 2 ? 700 : 400 }}>Payment</span>
        </div>
        <div style={{ width: '60px', height: '2px', background: 'var(--border)', margin: '0 1rem', alignSelf: 'center' }}></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: step >= 3 ? 1 : 0.5 }}>
          <div style={{ 
            width: '32px', height: '32px', borderRadius: '50%', background: step >= 3 ? 'var(--primary)' : 'var(--bg-card)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 
          }}>3</div>
          <span style={{ fontWeight: step === 3 ? 700 : 400 }}>Done</span>
        </div>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {error && (
          <div style={{ padding: '1rem', background: 'rgba(244, 63, 94, 0.1)', color: 'var(--accent)', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {step === 1 && (
          <div className="glass-card animate-fade" style={{ padding: '3rem' }}>
            <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Truck size={24} color="var(--primary)" /> Shipping Information
            </h2>
            <form onSubmit={handleShippingSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input required type="text" className="form-control" value={shippingData.name} onChange={e => setShippingData({...shippingData, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input required type="email" className="form-control" value={shippingData.email} onChange={e => setShippingData({...shippingData, email: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input required type="text" className="form-control" value={shippingData.address} onChange={e => setShippingData({...shippingData, address: e.target.value})} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>City</label>
                  <input required type="text" className="form-control" value={shippingData.city} onChange={e => setShippingData({...shippingData, city: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>ZIP Code</label>
                  <input required type="text" className="form-control" value={shippingData.zip} onChange={e => setShippingData({...shippingData, zip: e.target.value})} />
                </div>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                Continue to Payment <ChevronRight size={20} />
              </button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="glass-card animate-fade" style={{ padding: '3rem' }}>
            <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <CreditCard size={24} color="var(--primary)" /> Payment Details
            </h2>
            <form onSubmit={handlePaymentSubmit}>
              <div className="form-group">
                <label>Card Number</label>
                <input required type="text" className="form-control" placeholder="0000 0000 0000 0000" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input required type="text" className="form-control" placeholder="MM/YY" />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input required type="text" className="form-control" placeholder="123" />
                </div>
              </div>
              <div style={{ marginBottom: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                  <span>Total Amount:</span>
                  <span style={{ color: 'var(--primary)' }}>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="button" onClick={() => setStep(1)} style={{ background: 'transparent', color: 'var(--text-muted)' }}>
                  <ArrowLeft size={18} /> Back
                </button>
                <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  Pay & Complete Order
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 3 && (
          <div className="glass-card animate-fade" style={{ padding: '4rem', textAlign: 'center' }}>
            <div style={{ 
              width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' 
            }}>
              <CheckCircle size={48} color="#10b981" />
            </div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Thank You!</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '3rem' }}>
              Your order has been placed successfully. A confirmation email has been sent to your inbox.
            </p>
            <button className="btn-primary" onClick={() => navigate('/shop')}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
