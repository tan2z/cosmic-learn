// React hooks: useEffect
// Router: useNavigate
// Concepts: conditional rendering, onClick handler, cookie-based session guard

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const navigate = useNavigate();
  const { studentName, courseName, bestScore, progress, isLoggedIn, logout, topics, completed } = useApp();

  // Route guard — redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) navigate('/login');
  }, [isLoggedIn, navigate]);

  const handleLogout = () => {
    logout();           // clears cookies
    navigate('/login'); // redirect
  };

  return (
    <>
      <Navbar />
      <div className="glass-card" style={{ maxWidth: 900, margin: '60px auto', padding: 40, textAlign: 'center' }}>

        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
          <h1 className="gradient-title" style={{ fontSize: 36 }}>
            CosmicLearn Dashboard
          </h1>
          {/* Logout button - onClick event handler */}
          <button
            className="btn-cosmic"
            onClick={handleLogout}
            style={{ background: 'rgba(239,68,68,0.2)', color: '#f87171', border: '1px solid rgba(239,68,68,0.4)', fontSize: 13 }}
          >
            Logout 🚪
          </button>
        </div>

        {/* Stats cards */}
        <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 30 }}>
          <StatCard icon="👨‍🚀" label="Student"  value={studentName || 'Explorer'} />
          <StatCard icon="📚" label="Course"   value={courseName  || '—'} />
          <StatCard icon="🏆" label="Best Score" value={bestScore} />
          <StatCard icon="✅" label="Completed"  value={`${completed.length} / ${topics.length} topics`} />
        </div>

        {/* Progress bar */}
        <div style={{ marginBottom: 30 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14, color: '#94a3b8' }}>
            <span>Learning Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="progress-bar-wrap">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-cosmic" onClick={() => navigate('/learning')}>
            Continue Learning 🚀
          </button>
          <button className="btn-cosmic" onClick={() => navigate('/assessment')}
            style={{ background: 'rgba(167,139,250,0.2)', color: '#a78bfa', border: '1px solid rgba(167,139,250,0.4)' }}>
            Take Assessment 📝
          </button>
        </div>
      </div>
    </>
  );
}

// ── Reusable stat card sub-component ───────────────────────
function StatCard({ icon, label, value }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.05)',
      borderRadius: 16,
      padding: '20px 28px',
      minWidth: 160,
      textAlign: 'center',
      border: '1px solid rgba(255,255,255,0.08)',
    }}>
      <div style={{ fontSize: 28, marginBottom: 6 }}>{icon}</div>
      <div style={{ fontSize: 11, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
      <div style={{ fontSize: 16, color: '#e2e8f0', marginTop: 4, fontWeight: 500 }}>{value}</div>
    </div>
  );
}
