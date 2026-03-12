import { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Search, Filter } from 'lucide-react';

const Shop = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(false);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setLoading(true);
    setTimeout(() => setLoading(false), 300);
  };

  const handleCategory = (e) => {
    setCategory(e.target.value);
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '3rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <h1 style={{ fontSize: '2.5rem' }}>The Collection</h1>
        
        <div style={{ display: 'flex', gap: '1rem', flex: '1', maxWidth: '600px', width: '100%' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="form-control"
              style={{ paddingLeft: '2.5rem' }}
              value={search}
              onChange={handleSearch}
            />
          </div>
          
          <div style={{ position: 'relative' }}>
            <Filter size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <select 
              className="form-control"
              style={{ paddingLeft: '2.5rem', cursor: 'pointer', appearance: 'none', minWidth: '150px' }}
              value={category}
              onChange={handleCategory}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div style={{ position: 'relative', minHeight: '400px' }}>
        {loading && (
          <div style={{ 
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
            background: 'rgba(15, 23, 42, 0.5)', zIndex: 10, display: 'flex', 
            alignItems: 'center', justifyContent: 'center', borderRadius: '12px',
            backdropFilter: 'blur(2px)'
          }}>
            <div className="spinner"></div> 
            <span style={{ fontWeight: 600, color: 'var(--primary)' }}>Refreshing Collection...</span>
          </div>
        )}

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '2rem',
          opacity: loading ? 0.3 : 1,
          transition: 'var(--transition)'
        }}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {!loading && filteredProducts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
            <p>No products found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;