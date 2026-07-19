import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Star, Menu, X } from 'lucide-react';
import './index.css';

// Import images
import friendlyBottle from './assets/friendly_bottle.png';
import aboutFlatlay from './assets/about_flatlay.png';

const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Intersection Observer for the CSS 'reveal' animation (mimics Pearls Kitchen)
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    reveals.forEach(reveal => revealObserver.observe(reveal));

    return () => revealObserver.disconnect();
  }, []);

  return (
    <div>
      {/* ========== NAVBAR ========== */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        borderBottom: '1px solid #eaeaea',
        padding: '15px 0'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-brand)', fontSize: '2.2rem', color: 'var(--zobo-mid)', lineHeight: 1 }}>
            Poma Elixir
          </div>
          
          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
            {['Home', 'About', 'Services', 'Reviews'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} style={{
                fontWeight: 500, color: 'var(--text-primary)', fontSize: '0.95rem'
              }}>
                {item}
              </a>
            ))}
            <a href="https://wa.me/2348059516943" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
              Order Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: 0 }}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="mobile-menu">
            {['Home', 'About', 'Services', 'Reviews'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)}>
                {item}
              </a>
            ))}
            <a href="https://wa.me/2348059516943" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ marginTop: '10px', textAlign: 'center', display: 'block' }}>
              Order Now
            </a>
          </div>
        )}
      </nav>

      {/* ========== HERO SECTION (Premium Centered Layout) ========== */}
      <section id="home" className="hero-centered">
        <div className="container">
          
          <div className="hero-text-content">
            <div className="reveal">
              <div style={{
                fontFamily: 'var(--font-brand)',
                fontSize: '2.5rem',
                color: 'var(--gold)',
                marginBottom: '-10px',
                zIndex: 2,
                position: 'relative'
              }}>
                Crafted with love
              </div>
            </div>

            <div className="reveal" style={{ transitionDelay: '0.05s' }}>
              <div style={{
                display: 'inline-block',
                backgroundColor: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.25)',
                borderRadius: 'var(--radius-sm)',
                padding: '8px 20px',
                fontSize: '1rem',
                fontWeight: 600,
                color: '#fff',
                marginBottom: '10px',
                letterSpacing: '0.5px'
              }}>
                Only ₦500 / 50cl
              </div>
            </div>

            <div className="reveal" style={{ transitionDelay: '0.1s' }}>
              <h1 style={{ 
                fontFamily: 'var(--font-heading)', 
                fontSize: 'clamp(3rem, 6vw, 5rem)', 
                fontWeight: 800, 
                lineHeight: 1.1,
                color: '#ffffff',
                marginBottom: '20px',
                textShadow: '0 4px 12px rgba(0,0,0,0.3)'
              }}>
                Your Daily Dose of Refreshment
              </h1>
            </div>
            
            <div className="reveal" style={{ transitionDelay: '0.2s' }}>
              <p style={{ fontSize: '1.2rem', marginBottom: '40px', color: 'rgba(255, 255, 255, 0.9)', maxWidth: '600px', margin: '0 auto 40px auto' }}>
                100% natural Pineapple-flavoured Zobo. Freshly brewed and delivered straight to you in Delta State.
              </p>
            </div>
          </div>

          {/* Center Floating Image */}
          <div className="reveal" style={{ transitionDelay: '0.3s' }}>
            <div className="hero-floating-image">
              {/* Note: User will replace this image with a background-free transparent version later */}
              <img src={friendlyBottle} alt="Poma Elixir Zobo Bottle" />
            </div>
          </div>

          <div className="reveal btn-group" style={{ transitionDelay: '0.4s', position: 'relative', zIndex: 10 }}>
            <a href="https://wa.me/2348059516943" target="_blank" rel="noreferrer" className="btn" style={{
              backgroundColor: '#fff', color: 'var(--zobo-deep)', fontSize: '1.1rem', padding: '15px 35px'
            }}>
              Order via WhatsApp
            </a>
            <a href="#about" className="btn btn-outline" style={{ borderColor: '#fff', color: '#fff', fontSize: '1.1rem', padding: '15px 35px' }}>
              See Ingredients
            </a>
          </div>

        </div>
      </section>

      {/* ========== ABOUT SECTION ========== */}
      <section id="about" className="section-padding">
        <div className="container">

          <div className="section-header reveal">
            <span className="section-subtitle">Who We Are</span>
            <h2 className="section-title">The Poma Standard</h2>
            <div className="section-divider"></div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '60px', alignItems: 'center' }}>
            <div className="reveal">
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '20px' }}>
                Brewed Fresh Daily
              </h3>
              <p style={{ marginBottom: '20px' }}>
                At Poma Elixir, we believe true refreshment comes directly from the earth. Our signature Pineapple-flavoured Zobo is carefully brewed to capture the perfect balance of rich hibiscus and sweet pineapple, bringing you a drink that's as healthy as it is delicious.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' }}>
                {['Hibiscus Flower', 'Fresh Pineapple', 'Ginger Root', 'Whole Cloves'].map((ing, i) => (
                  <div key={i} style={{
                    border: '1px solid #eaeaea', padding: '15px', borderRadius: 'var(--radius-sm)',
                    fontWeight: 500, color: 'var(--text-primary)'
                  }}>
                    {ing}
                  </div>
                ))}
              </div>

              <h4 style={{ fontFamily: 'var(--font-heading)', color: 'var(--zobo-mid)', marginBottom: '15px', fontSize: '1.2rem' }}>
                Health Benefits
              </h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {['Supports healthy weight loss', 'Improves digestion system', 'Rich in anti-ageing antioxidants'].map((ben, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <CheckCircle2 size={18} color="var(--gold)" /> {ben}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal" style={{ transitionDelay: '0.2s' }}>
              <img src={aboutFlatlay} alt="Zobo Ingredients" style={{ borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ========== SERVICES SECTION ========== */}
      <section id="services" className="section-padding bg-wine">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle" style={{ color: 'var(--gold)' }}>What We Do</span>
            <h2 className="section-title">We Supply For Every Occasion</h2>
            <div className="section-divider"></div>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto 50px auto' }}>
            {[
              { title: 'Weddings', desc: 'Elegant refreshment for your special day guests.' },
              { title: 'Birthdays', desc: 'Healthy, natural drinks for parties of all sizes.' },
              { title: 'Corporate Events', desc: 'Premium beverages for meetings and retreats.' },
              { title: 'Supermarkets', desc: 'Wholesale supply for retail shelves.' },
              { title: 'Eateries', desc: 'Partner with us to serve your restaurant patrons.' },
              { title: 'Bulk Orders', desc: 'Custom large orders for any other occasion.' },
            ].map((service, i) => (
              <div key={i} className="reveal" style={{ 
                transitionDelay: `${i * 0.1}s`,
                display: 'flex', 
                flexDirection: 'column',
                padding: '25px 0',
                borderBottom: '1px solid rgba(255,255,255,0.15)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '10px' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: '#fff', margin: 0, fontWeight: 600 }}>
                    {service.title}
                  </h3>
                  <span style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.8)', fontStyle: 'italic' }}>
                    {service.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center reveal" style={{ textAlign: 'center' }}>
            <a href="https://wa.me/2348059516943" target="_blank" rel="noreferrer" className="btn" style={{
              backgroundColor: 'transparent', color: '#fff', border: '2px solid #fff', fontSize: '1.1rem', padding: '12px 30px'
            }}>
              Contact for Wholesale
            </a>
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS SECTION ========== */}
      <section id="reviews" className="section-padding">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle">Testimonials</span>
            <h2 className="section-title">Customer Love</h2>
            <div className="section-divider"></div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {[
              { name: 'Amaka O.', text: "This is the best zobo I've ever tasted! The pineapple flavor is so refreshing. I order every single week now." },
              { name: 'Chioma E.', text: "I used Poma Elixir for my wedding and all my guests couldn't stop talking about how delicious it was. Highly recommended!" },
              { name: 'Emeka D.', text: "Pure, natural, and absolutely delicious. You can really taste the quality. My whole family loves it!" }
            ].map((review, i) => (
              <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.15}s` }}>
                <div style={{
                  backgroundColor: '#fff', padding: '40px 30px', borderRadius: 'var(--radius-sm)',
                  border: '1px solid #eaeaea', height: '100%'
                }}>
                  <div style={{ display: 'flex', color: 'var(--gold)', marginBottom: '20px' }}>
                    {[1, 2, 3, 4, 5].map(star => <Star key={star} size={16} fill="currentColor" stroke="none" />)}
                  </div>
                  <p style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '25px', lineHeight: 1.7 }}>
                    "{review.text}"
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--zobo-bright)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                      {review.name.charAt(0)}
                    </div>
                    <h4 style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{review.name}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FOOTER SECTION ========== */}
      <footer className="bg-wine" style={{ color: 'rgba(255,255,255,0.8)', padding: '80px 0 30px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '60px' }}>

            <div>
              <div style={{ fontFamily: 'var(--font-brand)', fontSize: '2.5rem', color: '#fff', marginBottom: '15px', lineHeight: 1 }}>Poma Elixir</div>
              <p style={{ fontSize: '0.95rem', marginBottom: '20px', maxWidth: '300px' }}>
                Pure. Natural. Refreshingly You. Keep refrigerated always. Best served chilled.
              </p>
            </div>

            <div>
              <h4 style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontSize: '1.2rem', marginBottom: '20px' }}>Order Details</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.95rem' }}>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' }}>
                  <span>Price:</span> <strong style={{ color: '#fff' }}>₦500 / 50cl</strong>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' }}>
                  <span>Delivery:</span> <strong style={{ color: '#fff' }}>New Road axis, Sapele, Delta State</strong>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '4px' }}>
                  <span>Call us:</span>
                  <a href="tel:08059516943" style={{ fontWeight: 'bold', color: 'var(--gold)' }}>08059516943</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontSize: '1.2rem', marginBottom: '20px' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.95rem' }}>
                {['Home', 'About', 'Services', 'Reviews'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} style={{ color: 'rgba(255,255,255,0.8)', transition: 'color 0.2s ease' }}
                      onMouseOver={(e) => e.currentTarget.style.color = '#fff'}
                      onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          <div style={{ textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', fontSize: '0.85rem' }}>
            &copy; 2026 Poma Elixir. All rights reserved.
          </div>
        </div>
      </footer>

      {/* ========== STICKY WHATSAPP BUTTON (Simplified, less bubbly) ========== */}
      <a
        href="https://wa.me/2348059516943"
        target="_blank"
        rel="noreferrer"
        style={{
          position: 'fixed', bottom: '30px', right: '30px', backgroundColor: '#25D366', color: 'white',
          padding: '16px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-lg)', zIndex: 1000, transition: 'var(--transition-base)'
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
};

export default App;
