import { useAuth } from '../context/AuthContext';

const THEMES = [
  { id: 'vintage',   label: '📜 Vintage' },
  { id: 'cyberpunk', label: '🌃 Cyberpunk' },
  { id: 'nebula',    label: '🌌 Nebula' },
];

export default function Header({ currentView, onViewChange, onOpenAuth, theme, setTheme }) {
  const { user, logout, isAuthenticated } = useAuth();

  const handleDashboardClick = () => {
    if (!isAuthenticated) onOpenAuth();
    else onViewChange('dashboard');
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-icon">🗺</div>
        <div>
          <div className="header-title">NAMMA BENGALURU GPS</div>
          <div className="header-sub">DIJKSTRA'S SHORTEST PATH NAVIGATOR</div>
        </div>
      </div>

      <nav className="header-nav">
        <button className={`nav-link ${currentView === 'navigator'  ? 'active' : ''}`} onClick={() => onViewChange('navigator')}>🗺 Navigator</button>
        <button className={`nav-link ${currentView === 'guide'      ? 'active' : ''}`} onClick={() => onViewChange('guide')}>📚 Algorithm Guide</button>
        <button className={`nav-link ${currentView === 'dashboard'  ? 'active' : ''}`} onClick={handleDashboardClick}>
          👤 Dashboard {!isAuthenticated && <span className="lock-badge">🔒</span>}
        </button>
      </nav>

      <div className="header-right">
        {/* Theme Switcher */}
        <div className="theme-switcher">
          {THEMES.map(t => (
            <button
              key={t.id}
              className={`theme-btn ${theme === t.id ? 'active' : ''}`}
              onClick={() => setTheme(t.id)}
              title={t.label}
            >
              {t.label.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Auth */}
        {isAuthenticated ? (
          <div className="user-profile-menu">
            <span className="user-greeting">Hi, <strong>{user.name.split(' ')[0]}</strong>!</span>
            <button className="auth-action-btn logout-btn" onClick={logout}>Sign Out</button>
          </div>
        ) : (
          <button className="auth-action-btn login-btn" onClick={onOpenAuth}>Sign In</button>
        )}
        <div className="header-badge" style={{ marginLeft: 12 }}>v2.0</div>
      </div>
    </header>
  );
}
