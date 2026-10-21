import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUp, Moon, Sun } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useUiTheme } from '../hooks/useUiTheme';
import { apiFetch } from '../lib/api';
import RevealHeading from '../components/Landing/RevealHeading';
import { CreatorProfileCard } from '../components/ui/3d-testimonials';
import './LandingPage.css';
import './CommunityPage.css';

export default function CommunityPage() {
  const { isAuthenticated, user } = useAuth();
  const { theme, toggleTheme } = useUiTheme();

  const [profiles, setProfiles] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    document.title = 'Profilenc — Community';
    window.scrollTo(0, 0);

    return () => {
      document.title = 'Profilenc';
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    apiFetch('/api/u', { token: null })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load profiles');
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setProfiles(Array.isArray(data) ? data : []);
        setStatus('ready');
      })
      .catch(() => {
        if (cancelled) return;
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [requestId]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const countLabel = status === 'ready'
    ? `${profiles.length} public ${profiles.length === 1 ? 'profile' : 'profiles'}`
    : status === 'error'
      ? 'Public profiles'
      : 'Loading public profiles';

  return (
    <div className="landing-raw-root community-page-root">
      <header className="fn-header">
        <div className="fn-container fn-nav">
          <Link to="/" className="fn-logo">
            <span className="fn-logo-mark">
              <img src="/logo.svg" alt="" aria-hidden="true" />
            </span>
            Profilenc
          </Link>

          <nav className="fn-nav-links" aria-label="Main navigation">
            <Link to="/">Home</Link>
            <Link to="/community" aria-current="page">Community</Link>
          </nav>

          <div className="fn-nav-actions">
            <button
              type="button"
              className="fn-theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              <span className="fn-theme-toggle-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            {user?.isAdmin && (
              <Link to="/admin" className="fn-btn fn-btn-ghost fn-btn-small">
                Admin
              </Link>
            )}
            {isAuthenticated ? (
              <>
                <Link to={`/@${user.username}`} className="fn-btn fn-btn-ghost fn-btn-small">
                  My profile
                </Link>
                <Link to={`/@${user.username}/edit`} className="fn-btn fn-btn-coral fn-btn-small">
                  Studio editor
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="fn-btn fn-btn-ghost fn-btn-small">
                  Log in
                </Link>
                <Link to="/register" className="fn-btn fn-btn-coral fn-btn-small">
                  Get started <ArrowRight size={14} />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="fn-mobile-brand">
        <span className="fn-logo-mark">
          <img src="/logo.svg" alt="" aria-hidden="true" />
        </span>
        <span className="fn-mobile-brand-name">Profilenc</span>
      </div>

      <main className="community-page-main">
        <section className="fn-hero community-page-hero">
          <div className="fn-container">
            <p className="fn-eyebrow">02 / Community</p>
            <RevealHeading className="fn-display" text="Every public profile in one place." />
            <p className="fn-section-lead community-page-lead">
              Browse the pages people have built with Profilenc. Take a look
              around, borrow an idea, and find your own corner of the community.
            </p>

            <div className="community-page-meta">
              <span className="community-page-count">{countLabel}</span>
              <Link to="/" className="fn-btn fn-btn-ghost fn-btn-small">
                <ArrowLeft size={15} />
                Back to home
              </Link>
            </div>
          </div>
        </section>

        <section className="fn-section community-page-directory">
          <div className="fn-container">
            {status === 'loading' && (
              <div className="community-page-state" role="status" aria-live="polite">
                <span className="community-page-spinner" aria-hidden="true" />
                <p>Loading profiles&hellip;</p>
              </div>
            )}

            {status === 'error' && (
              <div className="community-page-state" role="alert">
                <h2>Could not load the community.</h2>
                <p>Check your connection and try again.</p>
                <button
                  type="button"
                  className="fn-btn fn-btn-coral"
                  onClick={() => {
                    setStatus('loading');
                    setRequestId((id) => id + 1);
                  }}
                >
                  Try again <ArrowRight size={16} />
                </button>
              </div>
            )}

            {status === 'ready' && profiles.length === 0 && (
              <div className="community-page-state">
                <h2>No public profiles yet.</h2>
                <p>Be the first page in the directory.</p>
                <Link
                  to={isAuthenticated ? `/@${user.username}/edit` : '/register'}
                  className="fn-btn fn-btn-coral"
                >
                  Create your profile <ArrowRight size={16} />
                </Link>
              </div>
            )}

            {status === 'ready' && profiles.length > 0 && (
              <div className="community-page-grid">
                {profiles.map((profile) => (
                  <CreatorProfileCard key={profile.username} profile={profile} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="fn-footer">
        <div className="fn-container fn-footer-inner">
          <div className="fn-footer-top">
            <div className="fn-footer-brand">
              <span className="fn-logo-mark">
                <img src="/logo.svg" alt="" aria-hidden="true" />
              </span>
              <span className="fn-footer-wordmark">Profilenc</span>
            </div>

            <div className="fn-footer-actions">
              <Link to="/" className="fn-footer-icon-btn" aria-label="Back to home">
                <ArrowLeft size={17} />
              </Link>
              <button
                type="button"
                className="fn-footer-icon-btn"
                onClick={scrollToTop}
                aria-label="Back to top"
              >
                <ArrowUp size={17} />
              </button>
            </div>
          </div>

          <div className="fn-footer-bottom">
            <div className="fn-footer-legal">
              <span>&copy; {new Date().getFullYear()} Profilenc</span>
              <span>All rights reserved</span>
            </div>

            <nav className="fn-footer-nav" aria-label="Footer">
              <div className="fn-footer-nav-row">
                <Link to="/">Home</Link>
                <Link to="/community">Community</Link>
                <a href="/#feedback">Feedback</a>
              </div>
              <div className="fn-footer-nav-row is-secondary">
                {isAuthenticated ? (
                  <>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to={`/@${user.username}/edit`}>Studio</Link>
                  </>
                ) : (
                  <>
                    <Link to="/login">Log in</Link>
                    <Link to="/register">Get started</Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
