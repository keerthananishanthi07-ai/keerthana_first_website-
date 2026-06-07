import React from 'react';
import './App.css';

export default function Dashboard({ userEmail, onLogout, onViewProjects }) {
  const stats = [
    { id: 1, label: 'Active learners', value: '420' },
    { id: 2, label: 'Ongoing batches', value: '8' },
    { id: 3, label: 'Placement rate', value: '94%' },
    { id: 4, label: 'Career calls', value: '24' },
  ];

  const courses = [
    { id: 1, title: 'DevOps & Cloud', subtitle: 'Hands-on AWS projects', status: 'Live now' },
    { id: 2, title: 'Data Science', subtitle: 'AI and Python pipelines', status: 'Next batch: Jul 2' },
    { id: 3, title: 'Cybersecurity', subtitle: 'Real threat simulation', status: 'Starting soon' },
  ];

  const recent = [
    { id: 1, text: 'Placement interview scheduled for Ravi', time: '1h ago' },
    { id: 2, text: 'New batch launched: AI Product Engineering', time: '4h ago' },
    { id: 3, text: 'Certification review completed for 16 learners', time: 'Yesterday' },
  ];

  return (
    <div className="dashboard-panel">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-eyebrow">KMHR Training Centre</span>
          <h1>Welcome back, {userEmail.split('@')[0] || 'Learner'}.</h1>
          <p>Get ready for your next IT job with guided courses, career coaching, and live mentor sessions.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="logout-button" onClick={onViewProjects}>
            View Construction Projects
          </button>
          <button className="logout-button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.id} className="stat-card dashboard-stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="dashboard-row">
          <div className="dashboard-card welcome-card">
            <h3>Training snapshot</h3>
            <p>Explore upcoming courses, check your success metrics, and stay on track for IT placement.</p>
            <div className="course-grid">
              {courses.map((course) => (
                <div key={course.id} className="course-card">
                  <div>
                    <h4>{course.title}</h4>
                    <p>{course.subtitle}</p>
                  </div>
                  <span className="course-status">{course.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="activities-card">
            <h3>Recent activity</h3>
            <ul className="activities-list">
              {recent.map((item) => (
                <li key={item.id}>
                  <div>{item.text}</div>
                  <div className="activity-time">{item.time}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
