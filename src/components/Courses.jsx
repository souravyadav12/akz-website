import React from 'react';
import { BookOpen, Award, Clock, ArrowRight } from 'lucide-react';

const Courses = () => {
  const courses = [
    {
      title: "MERN Stack Mastery",
      category: "Bootcamp",
      duration: "6 Months",
      level: "Beginner to Pro",
      features: ["React & Node.js", "MongoDB Aggregations", "Real-world Projects", "Interview Prep"]
    },
    {
      title: "Advanced Data Science & AI",
      category: "Specialization",
      duration: "4 Months",
      level: "Intermediate",
      features: ["Python & Pandas", "Machine Learning", "Neural Networks", "Deployment"]
    },
    {
      title: "UI/UX Design Engineering",
      category: "Internship",
      duration: "3 Months",
      level: "All Levels",
      features: ["Figma Mastery", "Design Systems", "Prototyping", "Live Client Work"]
    }
  ];

  return (
    <section id="courses" className="section">
      <div className="container">
        <h2 className="section-title">Courses & Internships</h2>
        <p className="section-subtitle">Jumpstart your career with our industry-aligned training programs. Learn from experts and work on real-world projects.</p>
        
        <div className="courses-grid">
          {courses.map((course, index) => (
            <div key={index} className="glass-card course-card">
              <div className="course-header">
                <span className="course-badge">{course.category}</span>
                <BookOpen size={48} color="white" opacity={0.8} />
              </div>
              <div className="course-content">
                <h3>{course.title}</h3>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', color: '#9ca3af', fontSize: '0.9rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Clock size={14} /> {course.duration}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Award size={14} /> {course.level}
                  </span>
                </div>
                
                <ul className="course-features">
                  {course.features.map((feature, i) => (
                    <li key={i}>
                      <ArrowRight className="feature-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className="btn btn-outline" style={{ width: '100%', textAlign: 'center' }}>
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
