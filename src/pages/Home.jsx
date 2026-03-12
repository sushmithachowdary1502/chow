import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, ShieldCheck, Zap, Heart } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section style={{ 
        padding: '6rem 2rem', 
        textAlign: 'center', 
        background: 'radial-gradient(circle at center, rgba(99, 102, 241, 0.15) 0%, transparent 70%)'
      }}>
        <div className="container">
          <h1 className="animate-fade" style={{ fontSize: '4.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Elevate Your <span style={{ color: 'var(--primary)' }}>Digital</span> Lifestyle
          </h1>
          <p className="animate-fade" style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
            Experience the next generation of premium tech and accessories. Curated for those who demand excellence.
          </p>
          <div className="animate-fade" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/shop" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Shop Now <ArrowRight size={20} />
            </Link>
            <button className="glass-card" style={{ padding: '1rem 2rem', background: 'transparent', fontWeight: 600 }}>
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container" style={{ padding: '4rem 0' }}>
        <h2 className="section-title">Featured Arrivals</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ padding: '4rem 2rem', background: 'rgba(255, 255, 255, 0.02)' }}>
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '3rem' 
          }}>
            {[
              { icon: <Zap color="var(--primary)" />, title: "Ultra Fast", desc: "Express delivery worldwide in under 48 hours." },
              { icon: <ShieldCheck color="var(--primary)" />, title: "Secure", desc: "End-to-end encrypted payments for your peace of mind." },
              { icon: <Heart color="var(--primary)" />, title: "Premium", desc: "Only the highest quality products selected for you." }
            ].map((feature, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '50%' }}>
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
