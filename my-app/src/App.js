import { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './Dashboard';
import ConstructionProjects from './ConstructionProjects';

const productItems = [
  { title: 'Cloud Fundamentals', info: 'Live classes', badge: 'Next batch: Jun 20' },
  { title: 'Full Stack Bootcamp', info: 'Placement support', badge: 'Seats left: 12' },
  { title: 'Cybersecurity Lab', info: 'Certification', badge: 'New syllabus' },
];

function App() {
  const [formMode, setFormMode] = useState('login');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [userEmail, setUserEmail] = useState('user@kmhr.com');
  const [currentView, setCurrentView] = useState('dashboard');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.email || !formData.password || (formMode === 'signup' && !formData.name)) {
      setMessage('Please fill in all required fields.');
      return;
    }
    if (rememberMe) {
      localStorage.setItem('savedEmail', formData.email);
    } else {
      localStorage.removeItem('savedEmail');
    }
    setUserEmail(formData.email);
    setIsAuthenticated(true);
    setMessage(
      formMode === 'login'
        ? `Welcome back, ${formData.email}!`
        : `Account created for ${formData.name}!`
    );
    setFormData({ name: '', email: '', password: '' });
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem('savedEmail');
      if (saved) {
        setFormData((prev) => ({ ...prev, email: saved }));
        setRememberMe(true);
      }
    } catch (e) {
      // ignore localStorage errors in strict environments
    }
  }, []);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('dashboard');
    setMessage('You have been logged out successfully.');
  };

  if (isAuthenticated) {
    return (
      <div className="App">
        {currentView === 'dashboard' && (
          <Dashboard
            userEmail={userEmail}
            onLogout={handleLogout}
            onViewProjects={() => setCurrentView('projects')}
          />
        )}
        {currentView === 'projects' && (
          <ConstructionProjects onBack={() => setCurrentView('dashboard')} />
        )}
      </div>
    );
  }

  return (
    <div className="App">
      <div className="page-container">
        <div className="sale-panel">
          <header className="sale-header">
            <div className="brand">KMHR IT JOB Hub</div>
            <div className="sale-tags">Training Centre</div>
          </header>

          <div className="sale-hero">
            <div>
              <span className="sale-eyebrow">IT job-ready learning</span>
              <h1>Practical training for future engineers.</h1>
              <p>
                Build real skills for software, cloud, and cybersecurity roles with KMHR's modern training and career coaching.
              </p>
            </div>
            <div className="hero-badge">IT JOB HUB</div>
          </div>

          <div className="product-grid">
            {productItems.map((item) => (
              <div key={item.title} className="product-card">
                <div className="product-thumb" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.info}</p>
                </div>
                <strong>{item.badge}</strong>
              </div>
            ))}
          </div>
        </div>

        <aside className="login-panel">
          <div className="login-card">
            <div className="login-header">
              <h2>{formMode === 'login' ? 'Login to KMHR Hub' : 'Create your KMHR account'}</h2>
              <div className="mode-switcher">
                <button className={formMode === 'login' ? 'active' : ''} onClick={() => setFormMode('login')}>
                  Login
                </button>
                <button className={formMode === 'signup' ? 'active' : ''} onClick={() => setFormMode('signup')}>
                  Sign up
                </button>
              </div>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              {formMode === 'signup' && (
                <label htmlFor="name">
                  Name
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required={formMode === 'signup'}
                  />
                </label>
              )}
              <label>
                Email
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label>
                Password
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </label>
              <label className="remember-row">
                <input
                  id="remember"
                  type="checkbox"
                  name="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>
              <button type="submit" className="submit-button">
                {formMode === 'login' ? 'Login' : 'Create account'}
              </button>
            </form>

            <div className="social-logins">
              <button type="button" className="social-button google">
                Continue with Google
              </button>
              <button type="button" className="social-button facebook">
                Continue with Facebook
              </button>
            </div>

            {message && (
              <div id="form-message" className="form-message" role="status" aria-live="polite">
                {message}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default App;
