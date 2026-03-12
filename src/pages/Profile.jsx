import { useAuth } from '../context/AuthContext';
import { User, Package, Mail, Calendar, ChevronRight } from 'lucide-react';
import { Navigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="container" style={{ padding: '4rem 2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '3rem', alignItems: 'start' }}>
        
        {/* User Info Card */}
        <div className="glass-card" style={{ padding: '2.5rem', textAlign: 'center' }}>
          <div style={{ 
            width: '100px', height: '100px', borderRadius: '50%', background: 'var(--primary)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem',
            color: 'white', fontSize: '2.5rem', fontWeight: 800
          }}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h2 style={{ marginBottom: '0.5rem' }}>{user.name}</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Mail size={16} /> {user.email}
          </p>
          
          <div style={{ textAlign: 'left', background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
              <Calendar size={18} color="var(--primary)" />
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Member Since</p>
                <p style={{ fontWeight: 600 }}>March 2026</p>
              </div>
            </div>
          </div>

          <button 
            onClick={logout} 
            className="btn-primary" 
            style={{ width: '100%', justifyContent: 'center', background: 'rgba(244, 63, 94, 0.1)', color: 'var(--accent)' }}
          >
            Logout
          </button>
        </div>

        {/* Order History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Package size={28} color="var(--primary)" /> Order History
          </h2>

          {!user.orders || user.orders.length === 0 ? (
            <div className="glass-card" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <p>You haven't placed any orders yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {user.orders.map((order, index) => (
                <div key={index} className="glass-card animate-fade" style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                    <div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Order ID: #{order.id}</p>
                      <p style={{ fontWeight: 600 }}>{order.date}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total</p>
                      <p style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.1rem' }}>${order.total.toFixed(2)}</p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', padding: '0.5rem 0' }}>
                    {order.items.map((item, i) => (
                      <img 
                        key={i} 
                        src={item.image} 
                        alt={item.name} 
                        style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} 
                      />
                    ))}
                  </div>

                  <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button style={{ background: 'transparent', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem', fontWeight: 600 }}>
                      View Details <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Profile;
