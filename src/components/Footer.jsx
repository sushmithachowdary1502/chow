const Footer = () => {
  return (
    <footer style={{ 
      padding: '4rem 2rem 2rem', 
      borderTop: '1px solid var(--border)', 
      marginTop: '4rem',
      color: 'var(--text-muted)'
    }}>
      <div className="container" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '2rem' 
      }}>
        <div>
          <h3 style={{ color: 'white', marginBottom: '1rem' }}>ANTIGRAVITY SHOP</h3>
          <p>Premium e-commerce experience built for the future.</p>
        </div>
        <div>
          <h4 style={{ color: 'white', marginBottom: '1rem' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none' }}>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Shipping Policy</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{ color: 'white', marginBottom: '1rem' }}>Newsletter</h4>
          <p>Subscribe to get special offers and first look at new arrivals.</p>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '3rem', fontSize: '0.8rem' }}>
        &copy; 2026 Antigravity Shop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
