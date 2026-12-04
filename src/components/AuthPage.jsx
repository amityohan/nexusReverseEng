import { useEffect, useRef, useState } from 'react';
import '../styles/auth.css';

function getPasswordStrength(pw) {
  if (!pw) return { score: 0, label: '' };
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 10) score += 1;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;

  const labels = ['', 'Weak', 'Fair', 'Strong', 'Fortress'];
  return { score, label: labels[score] };
}

export default function AuthPage({ initialMode = 'signin' }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const panelRef = useRef(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const strength = getPasswordStrength(password);

  const handlePanelPointerMove = (e) => {
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--glow-x', `${x.toFixed(1)}%`);
    el.style.setProperty('--glow-y', `${y.toFixed(1)}%`);
  };

  return (
    <section className="auth-page" aria-labelledby="auth-heading">
      <div className="auth-shell">
        {/* LEFT DYNAMIC VISUAL PANEL */}
        <div
          ref={panelRef}
          className="auth-visual-panel"
          onPointerMove={handlePanelPointerMove}
        >
          <div className="auth-visual-glow" aria-hidden="true" />

          <div className="auth-visual-top">
            <span className="auth-visual-badge">NEXORA ID</span>
            <span className="auth-visual-step">
              {mode === 'signin' ? '01 / SIGN IN' : '02 / JOIN'}
            </span>
          </div>

          <div key={mode} className="auth-visual-copy">
            <h1 id="auth-heading" className="auth-visual-heading">
              {mode === 'signin' ? (
                <>
                  Welcome back to <em>precision.</em>
                </>
              ) : (
                <>
                  Step into <em>curated</em> hardware.
                </>
              )}
            </h1>
            <p className="auth-visual-desc">
              {mode === 'signin'
                ? 'Access your saved wishlist, synced shopping bag, and verified serial warranty records in one place.'
                : 'Create your Nexora ID to unlock launch drops, member pricing, and instant 24-hour dispatch tracking.'}
            </p>
          </div>

          <ul className="auth-visual-perks">
            <li>
              <span className="auth-perk-dot" aria-hidden="true" />
              <span>Sealed Manufacturer Warranty</span>
            </li>
            <li>
              <span className="auth-perk-dot" aria-hidden="true" />
              <span>Verified Genuine Serial Numbers</span>
            </li>
            <li>
              <span className="auth-perk-dot" aria-hidden="true" />
              <span>Use code NEXORA for 10% off first device</span>
            </li>
          </ul>
        </div>

        {/* RIGHT INTERACTIVE VISUAL FORM PANEL */}
        <div className="auth-form-panel">
          <div className="auth-mode-tabs" role="tablist" aria-label="Authentication mode">
            <div
              className="auth-mode-indicator"
              style={{
                transform:
                  mode === 'signin' ? 'translateX(0%)' : 'translateX(100%)',
              }}
              aria-hidden="true"
            />
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              className={`auth-mode-tab ${mode === 'signin' ? 'is-active' : ''}`}
              onClick={() => setMode('signin')}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              className={`auth-mode-tab ${mode === 'signup' ? 'is-active' : ''}`}
              onClick={() => setMode('signup')}
            >
              Create Account
            </button>
          </div>

          <form
            className="auth-form"
            onSubmit={(e) => e.preventDefault()}
            noValidate
          >
            {mode === 'signup' && (
              <div className="auth-field auth-field-animate">
                <label htmlFor="auth-name">Full Name</label>
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Mercer"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="auth-email">Email Address</label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="auth-password">Password</label>
                {mode === 'signin' && (
                  <button type="button" className="auth-forgot-btn">
                    Forgot password?
                  </button>
                )}
              </div>

              <div className="auth-password-wrap">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={
                    mode === 'signin' ? 'current-password' : 'new-password'
                  }
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              {mode === 'signup' && password.length > 0 && (
                <div className="auth-strength">
                  <div className="auth-strength-bars" aria-hidden="true">
                    {[1, 2, 3, 4].map((step) => (
                      <span
                        key={step}
                        className={`auth-strength-seg ${strength.score >= step ? `level-${strength.score}` : ''}`}
                      />
                    ))}
                  </div>
                  <span className="auth-strength-label">{strength.label}</span>
                </div>
              )}
            </div>

            {mode === 'signup' && (
              <div className="auth-field auth-field-animate">
                <label htmlFor="auth-confirm">Confirm Password</label>
                <input
                  id="auth-confirm"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            )}

            {mode === 'signin' && (
              <label className="auth-remember-row">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Keep me signed in on this device</span>
              </label>
            )}

            <button type="submit" className="auth-submit-btn">
              {mode === 'signin' ? 'Sign In to Nexora' : 'Create Nexora ID'}
            </button>
          </form>

          <p className="auth-switch-foot">
            {mode === 'signin' ? (
              <>
                New to Nexora?{' '}
                <button type="button" onClick={() => setMode('signup')}>
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have a Nexora ID?{' '}
                <button type="button" onClick={() => setMode('signin')}>
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
