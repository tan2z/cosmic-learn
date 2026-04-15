// React hooks used: useState, useEffect
// Router hooks used: useNavigate
// Concepts: controlled inputs, form e.preventDefault, cookie-based session

import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Login() {
  const navigate  = useNavigate();
  const { login, isLoggedIn, isRegistered } = useApp();

  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [msg,      setMsg]      = useState({ text: '', ok: false });
  const [loading,  setLoading]  = useState(false);

  // If already logged in, skip straight to dashboard
  useEffect(() => {
    if (isLoggedIn) navigate('/dashboard');
  }, [isLoggedIn, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault(); // Form submission concept
    setLoading(true);
    setTimeout(() => {   // slight delay for UX feel
      const result = login(email, password);
      if (result.ok) {
        setMsg({ text: 'Login successful 🚀', ok: true });
        setTimeout(() => navigate('/dashboard'), 800);
      } else {
        setMsg({ text: result.error, ok: false });
      }
      setLoading(false);
    }, 400);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: 20 }}>
      <div className="glass-card" style={{ padding: 40, width: 380, textAlign: 'center' }}>
        <h2 className="gradient-title" style={{ fontSize: 28, marginBottom: 8 }}>CosmicLearn</h2>
        <p style={{ color: '#94a3b8', fontSize: 13, marginBottom: 28 }}>Sign in to continue your mission</p>

        <form onSubmit={handleSubmit}>
          <input
            className="cosmic-input"
            type="email"
            placeholder="VIT Email"
            value={email}
            onChange={e => setEmail(e.target.value)}  // onChange event handler
            required
          />
          <input
            className="cosmic-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="btn-cosmic btn-cosmic-full"
            style={{ marginTop: 16, opacity: loading ? 0.7 : 1 }}
            disabled={loading}
          >
            {loading ? 'Launching...' : 'Login 🚀'}
          </button>
        </form>

        {msg.text && (
          <p style={{ marginTop: 14, fontSize: 14, color: msg.ok ? '#22c55e' : '#f87171' }}>
            {msg.text}
          </p>
        )}

        <div style={{ marginTop: 20, fontSize: 13, color: '#94a3b8' }}>
          {isRegistered
            ? <span>Returning explorer — just log in above</span>
            : <>No account yet?{' '}
                {/* Link component for routing */}
                <Link to="/course" style={{ color: '#38bdf8', textDecoration: 'none' }}>Register here</Link>
              </>
          }
        </div>

        {/* Cookie notice */}
        <p style={{ marginTop: 16, fontSize: 11, color: '#475569' }}>
          🍪 A session cookie is stored for 7 days on successful login
        </p>
      </div>
    </div>
  );
}
