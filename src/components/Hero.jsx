import React from 'react';
import { ArrowRight, Terminal } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-shapes">
        <div className="shape-1"></div>
        <div className="shape-2"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <h1>Transforming Ideas into <span>Digital Reality</span></h1>
          <p>We deliver cutting-edge IT solutions, exceptional development services, and industry-leading training programs to accelerate your technological growth.</p>
          <div className="hero-buttons">
            <a href="#services" className="btn btn-primary">Our Services</a>
            <a href="#contact" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Get in Touch <ArrowRight size={18} />
            </a>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="abstract-dashboard">
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ height: '40px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', alignItems: 'center', padding: '0 15px' }}>
                <Terminal size={18} color="#6366f1" style={{ marginRight: '10px' }} />
                <span style={{ color: '#a5b4fc', fontFamily: 'monospace' }}>npm start akz-innovations</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div style={{ height: '120px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '8px', border: '1px solid rgba(99, 102, 241, 0.2)' }}></div>
                <div style={{ height: '120px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '8px', border: '1px solid rgba(139, 92, 246, 0.2)' }}></div>
              </div>
              <div style={{ height: '80px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
