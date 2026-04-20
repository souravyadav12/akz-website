import React from 'react';
import { Target, Users, Zap, CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-content">
          <div className="about-image">
            <div style={{
              width: '100%',
              height: '500px',
              background: 'linear-gradient(45deg, #13131a 0%, #1e1e2f 100%)',
              borderRadius: '1rem',
              border: '1px solid rgba(255,255,255,0.05)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Abstract decorative elements for "About Us" graphic */}
              <div style={{ position: 'absolute', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.2)', filter: 'blur(40px)', top: '10%', left: '10%' }}></div>
              <div style={{ position: 'absolute', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(139, 92, 246, 0.2)', filter: 'blur(40px)', bottom: '10%', right: '10%' }}></div>
              
              <div style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)', padding: '2rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', zIndex: 1 }}>
                <Users size={64} color="#6366f1" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontFamily: 'Outfit, sans-serif' }}>Innovating Since 2020</h3>
                <p style={{ color: '#9ca3af' }}>Empowering businesses globally.</p>
              </div>
            </div>
            
            {/* Overlay badge */}
            <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)', color: 'white', fontWeight: 'bold' }}>
              <div style={{ fontSize: '2rem', lineHeight: '1' }}>5+</div>
              <div style={{ fontSize: '0.9rem', opacity: '0.9' }}>Years Experience</div>
            </div>
          </div>
          
          <div className="about-text">
            <h2 className="section-title" style={{ textAlign: 'left' }}>Who We Are</h2>
            <p style={{ fontSize: '1.1rem', color: '#9ca3af', marginBottom: '1.5rem' }}>
              Akz IT Solutions is a forward-thinking technology agency committed to bridging the gap between complex business challenges and innovative software solutions. 
            </p>
            <p style={{ fontSize: '1.1rem', color: '#9ca3af', marginBottom: '2rem' }}>
              Our team of expert developers, designers, and strategists work collaboratively to deliver products that not only look stunning but perform flawlessly.
            </p>
            
            <ul style={{ listStyle: 'none', marginBottom: '2.5rem' }}>
              {['Client-Centric Approach', 'Agile Development Methodology', 'uncompromising Quality Standards', 'Continuous Technical Support'].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', fontSize: '1.05rem' }}>
                  <CheckCircle2 color="#6366f1" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            
            <div className="about-stats">
              <div className="stat-item">
                <h4>200+</h4>
                <p>Projects Delivered</p>
              </div>
              <div className="stat-item">
                <h4>50+</h4>
                <p>Expert Team Members</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
