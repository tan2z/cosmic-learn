import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

const TOPIC_ROUTES = {
  'Web Search': '/learning/websearch',
  'Data Indexing': '/learning/indexing',
  'Search Algorithms': '/learning/algorithms',
  'Keyword Research': '/learning/websearch',
  'On-Page SEO': '/learning/websearch',
  'Link Building': '/learning/websearch',
  'PageRank': '/learning/algorithms',
  'Ranking Algorithms': '/learning/algorithms',
  'Search Optimization': '/learning/algorithms',
};

export default function Learning() {
  const navigate = useNavigate();
  const { topics, completed, progress } = useApp();

  return (
    <>
      <Navbar />
      <h1 className="gradient-title" style={{ textAlign: 'center', marginTop: 60, fontSize: 36 }}>
        Your Learning Topics
      </h1>

      <div style={{ maxWidth: 500, margin: '40px auto', textAlign: 'center' }}>
        <p style={{ marginBottom: 10 }}>Learning Progress</p>
        <div className="progress-bar-wrap">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <p style={{ marginTop: 8, color: '#94a3b8', fontSize: 14 }}>{progress}%</p>
      </div>

      {topics.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: 40 }}>
          No topics found. Please register for a course first.
        </p>
      ) : (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginTop: 50, flexWrap: 'wrap', padding: '0 20px 60px' }}>
          {topics.map(topic => {
            const done = completed.includes(topic);
            return (
              <div
                key={topic}
                className="glass-card"
                onClick={() => navigate(TOPIC_ROUTES[topic] || '/learning')}
                style={{
                  width: 250,
                  padding: 30,
                  textAlign: 'center',
                  cursor: 'pointer',
                  animation: 'float 4s infinite ease-in-out',
                  transition: 'transform 0.2s',
                  position: 'relative',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                {done && (
                  <span style={{ position: 'absolute', top: 12, right: 16, color: '#22c55e', fontSize: 18 }}>✓</span>
                )}
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", color: '#38bdf8' }}>{topic}</h3>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
