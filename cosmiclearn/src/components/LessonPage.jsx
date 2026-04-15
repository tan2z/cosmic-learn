import { useEffect } from 'react';
import Navbar from './Navbar';
import { useApp } from '../context/AppContext';

export default function LessonPage({ topicKey, title, videoId, sections }) {
  const { markComplete } = useApp();

  useEffect(() => {
    markComplete(topicKey);
  }, [topicKey, markComplete]);

  return (
    <>
      <Navbar />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '80px 20px' }}>
        <h1 className="gradient-title" style={{ fontSize: 36, marginBottom: 30 }}>{title}</h1>
        {videoId && (
          <div style={{ marginBottom: 30 }}>
            <iframe
              width="700" height="400"
              src={`https://www.youtube.com/embed/${videoId}`}
              frameBorder="0" allowFullScreen title={title}
              style={{ borderRadius: 12, maxWidth: '100%' }}
            />
          </div>
        )}
        <div className="glass-card" style={{ maxWidth: 800, padding: 35, textAlign: 'left', lineHeight: 1.8 }}>
          {sections.map((s, i) => (
            <div key={i}>
              <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 18, color: '#38bdf8', marginBottom: 10, marginTop: i > 0 ? 20 : 0 }}>
                {s.heading}
              </h2>
              {s.paragraphs.map((p, j) => (
                <p key={j} style={{ fontSize: 15, color: '#e5e7eb', marginBottom: 15 }}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}