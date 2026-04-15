import { useState } from 'react';
import Navbar from '../components/Navbar';

export default function Feedback() {
  const [form, setForm] = useState({ name: '', email: '', rating: '', message: '' });
  const [submitted, setSubmitted] = useState('');

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(`🚀 Thank you ${form.name}! Your feedback helps improve CosmicLearn.`);
    setForm({ name: '', email: '', rating: '', message: '' });
  };

  return (
    <>
      <Navbar />
      <h1 className="gradient-title" style={{ textAlign: 'center', marginTop: 60, fontSize: 36 }}>
        Mission Feedback
      </h1>
      <div className="glass-card" style={{ maxWidth: 600, margin: '60px auto', padding: 40 }}>
        <form onSubmit={handleSubmit}>
          <input
            className="cosmic-input"
            placeholder="Your Name"
            value={form.name}
            onChange={set('name')}
            required
          />
          <input
            className="cosmic-input"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={set('email')}
            required
          />
          <select
            className="cosmic-select"
            value={form.rating}
            onChange={set('rating')}
            required
          >
            <option value="">Rate Your Experience</option>
            <option>⭐⭐⭐⭐⭐ Excellent</option>
            <option>⭐⭐⭐⭐ Good</option>
            <option>⭐⭐⭐ Average</option>
            <option>⭐⭐ Needs Improvement</option>
            <option>⭐ Poor</option>
          </select>
          <textarea
            className="cosmic-textarea"
            placeholder="Share your feedback about CosmicLearn..."
            value={form.message}
            onChange={set('message')}
          />
          <button type="submit" className="btn-cosmic btn-cosmic-full" style={{ marginTop: 20 }}>
            Submit Feedback 🚀
          </button>
        </form>
        {submitted && (
          <p style={{ textAlign: 'center', marginTop: 20, fontSize: 18, color: '#a5b4fc' }}>
            {submitted}
          </p>
        )}
      </div>
    </>
  );
}
