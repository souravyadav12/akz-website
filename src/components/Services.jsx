import React from 'react';
import { MonitorPlay, Smartphone, Globe, Code2, Database, ShieldCheck } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <MonitorPlay size={24} />,
      title: "Web Development",
      description: "Custom, responsive, and high-performance websites built with modern frameworks tailored to your business needs."
    },
    {
      icon: <Smartphone size={24} />,
      title: "Mobile App Dev",
      description: "Native and cross-platform mobile applications that provide seamless user experiences iOS and Android."
    },
    {
      icon: <Globe size={24} />,
      title: "Digital Marketing",
      description: "Data-driven marketing strategies, SEO, and social media campaigns to boost your online visibility and ROI."
    },
    {
      icon: <Code2 size={24} />,
      title: "Software Solutions",
      description: "Enterprise-grade software architecture and development for scalable and robust business operations."
    },
    {
      icon: <Database size={24} />,
      title: "Cloud Infrastructure",
      description: "Secure and scalable cloud hosting, migration, and management services on AWS, Azure, and Google Cloud."
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Cybersecurity",
      description: "Comprehensive security audits, vulnerability assessments, and robust protection for your digital assets."
    }
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="section-title">Our Premium Services</h2>
        <p className="section-subtitle">We combine technical expertise with creative innovation to deliver solutions that drive growth and operational excellence.</p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="glass-card service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
