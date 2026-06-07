import React from 'react';
import './App.css';

export default function ConstructionProjects({ onBack }) {
  const projects = [
    {
      id: 1,
      title: 'Commercial Tower Complex',
      location: 'Downtown District',
      status: 'In Progress',
      completion: '85%',
      budget: '₹45 Cr',
      image: 'linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)',
    },
    {
      id: 2,
      title: 'Residential Campus',
      location: 'Tech Park',
      status: 'Completed',
      completion: '100%',
      budget: '₹28 Cr',
      image: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
    },
    {
      id: 3,
      title: 'Modern Office Park',
      location: 'Business Hub',
      status: 'Planning',
      completion: '15%',
      budget: '₹32 Cr',
      image: 'linear-gradient(135deg, #06b6d4 0%, #14b8a6 100%)',
    },
    {
      id: 4,
      title: 'Infrastructure Bridge',
      location: 'Connecting Ring',
      status: 'In Progress',
      completion: '60%',
      budget: '₹18 Cr',
      image: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
    },
    {
      id: 5,
      title: 'Smart City District',
      location: 'Future Zone',
      status: 'In Progress',
      completion: '40%',
      budget: '₹75 Cr',
      image: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
    },
    {
      id: 6,
      title: 'Sustainable Housing',
      location: 'Green Valley',
      status: 'Completed',
      completion: '100%',
      budget: '₹22 Cr',
      image: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    },
  ];

  const stats = [
    { label: 'Active Projects', value: '8', icon: '🏗️' },
    { label: 'Completed', value: '12', icon: '✅' },
    { label: 'Total Investment', value: '₹425 Cr', icon: '💰' },
    { label: 'Workforce', value: '2,400+', icon: '👷' },
  ];

  return (
    <div className="construction-page">
      {/* Header */}
      <div className="construction-header">
        <div className="construction-logo">
          <div className="logo-icon">🏢</div>
          <div>
            <h1>BuildCraft Construction</h1>
            <p>Modern Infrastructure Solutions</p>
          </div>
        </div>
        <button className="back-button" onClick={onBack}>
          ← Back to Dashboard
        </button>
      </div>

      {/* Hero Section */}
      <div className="construction-hero">
        <div className="hero-content">
          <span className="hero-tag">Building Tomorrow</span>
          <h2>Innovative Construction Projects</h2>
          <p>Delivering world-class infrastructure with precision, quality, and innovation across multiple sectors.</p>
        </div>
        <div className="hero-stats">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-box">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="projects-section">
        <h3 className="section-title">Showcase Projects</h3>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image" style={{ background: project.image }} />
              <div className="project-content">
                <h4>{project.title}</h4>
                <p className="project-location">📍 {project.location}</p>
                <div className="project-meta">
                  <div className="meta-item">
                    <span className="meta-label">Status</span>
                    <span className={`status-badge ${project.status.toLowerCase().replace(' ', '-')}`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Budget</span>
                    <span className="meta-value">{project.budget}</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${project.completion}` }} />
                </div>
                <p className="progress-text">{project.completion} Complete</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="construction-cta">
        <h3>Ready to Join Our Team?</h3>
        <p>We're looking for skilled engineers, architects, and project managers.</p>
        <button className="cta-button">View Career Opportunities</button>
      </div>
    </div>
  );
}
