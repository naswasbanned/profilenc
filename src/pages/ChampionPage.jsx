import { useEffect, useRef, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import Lenis from 'lenis';
import { ArrowLeft, ArrowRight, ArrowUp, Moon, PartyPopper, Sun, Trophy } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useUiTheme } from '../hooks/useUiTheme';
import WinnerSection from '../components/Landing/WinnerEvent/WinnerSection';
import { useWinnerCelebration } from '../components/Landing/WinnerEvent/useWinnerCelebration';
import { WINNER_EVENT } from '../components/Landing/WinnerEvent/winnerEvent.config';
import './LandingPage.css';
import './ChampionPage.css';

const WinnerCelebration = lazy(() => import('../components/Landing/WinnerEvent/WinnerCelebration'));

function wantsSmoothScroll() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return (
    !window.matchMedia('(pointer: coarse)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function ChampionPage() {
  const { isAuthenticated, user } = useAuth();
  const { theme, toggleTheme } = useUiTheme();
  const celebration = useWinnerCelebration();
  const lenisRef = useRef(null);
  const { competition } = WINNER_EVENT;

  useEffect(() => {
    document.title = `Profilenc — ${competition.placementLabel} (${competition.year})`;
    window.scrollTo(0, 0);

    if (!wantsSmoothScroll()) {
      return () => {
        document.title = 'Profilenc';
      };
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: true,
    });
    lenisRef.current = lenis;

    return () => {
      document.title = 'Profilenc';
      lenisRef.current = null;
      lenis.destroy();
    };
  }, [competition.placementLabel, competition.year]);

  const scrollToTop = () => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.9 });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="landing-raw-root champion-page-root">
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
            <Link to="/community">Community</Link>
            <Link to="/champion" aria-current="page">Memories</Link>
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

      <main className="champion-page-main">
        <div className="champion-archive-bar">
          <div className="fn-container champion-archive-inner">
            <Link to="/" className="fn-btn fn-btn-ghost fn-btn-small">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to home
            </Link>

            <span className="champion-archive-pill">
              <Trophy size={13} aria-hidden="true" />
              Memory archive &middot; {competition.name} &middot; {competition.year}
            </span>

            <button
              type="button"
              className="fn-btn fn-btn-butter fn-btn-small champion-replay-btn"
              onClick={celebration.replay}
            >
              <PartyPopper size={14} aria-hidden="true" />
              Replay moment
            </button>
          </div>
        </div>

        <WinnerSection onReplay={celebration.replay} lenisRef={lenisRef} />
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
              <span>Kept for the memories</span>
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

      {WINNER_EVENT.enabled && celebration.requested && (
        <Suspense fallback={null}>
          <WinnerCelebration
            open={celebration.open}
            onClose={celebration.close}
            lenisRef={lenisRef}
          />
        </Suspense>
      )}
    </div>
  );
}
