// React hooks: useState
// Concepts: controlled form, e.preventDefault, dynamic rendering, conditional rendering
// Components: PasswordStrengthMeter (child component)

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp, validatePassword, getPasswordStrength } from '../context/AppContext';

// ── Child component: Password Strength Meter ────────────────
function PasswordStrengthMeter({ password }) {
  if (!password) return null;
  const strength = getPasswordStrength(password);
  const errors   = validatePassword(password);

  return (
    <div style={{ marginBottom: 8 }}>
      {/* Strength bar */}
      <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 20, height: 6, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: strength.width,
          background: strength.color,
          transition: 'width 0.4s, background 0.4s',
          borderRadius: 20,
        }} />
      </div>
      <p style={{ fontSize: 12, color: strength.color, marginTop: 4, textAlign: 'right' }}>
        {strength.label} password
      </p>
      {/* Requirements list */}
      {errors.length > 0 && (
        <ul style={{ listStyle: 'none', padding: 0, marginTop: 6 }}>
          {errors.map(e => (
            <li key={e} style={{ fontSize: 11, color: '#f87171', marginBottom: 2 }}>✗ {e}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ── Interest options per course ─────────────────────────────
const INTERESTS = {
  search: ['Web Search', 'Data Indexing', 'Search Algorithms'],
  seo:    ['Keyword Research', 'On-Page SEO', 'Link Building'],
  algo:   ['PageRank', 'Ranking Algorithms', 'Search Optimization'],
};

// ── Main Course Registration Component ─────────────────────
export default function Course() {
  const navigate = useNavigate();
  const { register, isRegistered } = useApp();

  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    college: '', course: '', gender: '',
  });
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [errors, setErrors]   = useState({});
  const [success, setSuccess] = useState(false);

  // Generic field setter (event handler concept)
  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }));
    setErrors(prev => ({ ...prev, [field]: '' })); // clear field error on change
  };

  const handleCourseChange = (e) => {
    setForm(f => ({ ...f, course: e.target.value }));
    setSelectedTopics([]);
  };

  const toggleTopic = (topic) => {
    setSelectedTopics(prev =>
      prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]
    );
  };

  // Validate all fields, return true if valid
  const validate = () => {
    const errs = {};
    if (form.name.trim().split(' ').length < 2)          errs.name = 'Enter your full name (first + last)';
    if (!form.email.endsWith('@vitstudent.ac.in'))        errs.email = 'Must be a VIT student email';
    const pwErrors = validatePassword(form.password);
    if (pwErrors.length > 0)                              errs.password = 'Password does not meet requirements';
    if (form.password !== form.confirmPassword)           errs.confirmPassword = 'Passwords do not match';
    if (!form.college.toLowerCase().includes('vit'))      errs.college = 'Must be VIT';
    if (!form.course)                                     errs.course = 'Select a course';
    if (selectedTopics.length === 0)                      errs.topics = 'Select at least one topic';
    if (!form.gender)                                     errs.gender = 'Select your gender';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // e.preventDefault concept
    if (!validate()) return;
    register({ ...form, selectedTopics });
    setSuccess(true);
    setTimeout(() => navigate('/login'), 1500);
  };

  const interests = INTERESTS[form.course] || [];

  return (
    <>
      <Navbar />
      <h1 className="gradient-title" style={{ textAlign: 'center', marginTop: 60, fontSize: 36 }}>
        Course Registration
      </h1>

      {/* Show banner if already registered */}
      {isRegistered && (
        <div style={{ maxWidth: 600, margin: '20px auto 0', padding: '12px 20px', background: 'rgba(56,189,248,0.1)', borderRadius: 12, textAlign: 'center', border: '1px solid rgba(56,189,248,0.3)' }}>
          <span style={{ color: '#38bdf8', fontSize: 14 }}>
            ✓ You already have an account.{' '}
            <Link to="/login" style={{ color: '#a78bfa', textDecoration: 'none' }}>Go to Login →</Link>
          </span>
        </div>
      )}

      <div className="glass-card" style={{ maxWidth: 600, margin: '30px auto 60px', padding: 40 }}>
        {success ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <p style={{ fontSize: 40 }}>🚀</p>
            <p style={{ fontSize: 18, color: '#22c55e', marginTop: 12 }}>Registration Successful!</p>
            <p style={{ color: '#94a3b8', fontSize: 14, marginTop: 8 }}>Redirecting to login...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>

            {/* Name */}
            <input className="cosmic-input" placeholder="Full Name" value={form.name} onChange={set('name')} />
            {errors.name && <p style={errStyle}>{errors.name}</p>}

            {/* Email */}
            <input className="cosmic-input" type="email" placeholder="VIT Email (example@vitstudent.ac.in)" value={form.email} onChange={set('email')} />
            {errors.email && <p style={errStyle}>{errors.email}</p>}

            {/* Password + strength meter */}
            <input className="cosmic-input" type="password" placeholder="Create Password" value={form.password} onChange={set('password')} />
            <PasswordStrengthMeter password={form.password} />
            {errors.password && <p style={errStyle}>{errors.password}</p>}

            {/* Confirm password */}
            <input className="cosmic-input" type="password" placeholder="Confirm Password" value={form.confirmPassword} onChange={set('confirmPassword')} />
            {errors.confirmPassword && <p style={errStyle}>{errors.confirmPassword}</p>}

            {/* College */}
            <input className="cosmic-input" placeholder="College / Organization" value={form.college} onChange={set('college')} />
            {errors.college && <p style={errStyle}>{errors.college}</p>}

            {/* Course dropdown */}
            <select className="cosmic-select" value={form.course} onChange={handleCourseChange}>
              <option value="">Select Course</option>
              <option value="search">Introduction to Search Engines</option>
              <option value="seo">SEO Fundamentals</option>
              <option value="algo">Search Engine Algorithms</option>
            </select>
            {errors.course && <p style={errStyle}>{errors.course}</p>}

            {/* Dynamic interests */}
            <div style={{ marginTop: 15 }}>
              <p style={{ marginBottom: 8 }}>Area of Interest</p>
              {interests.length === 0
                ? <p style={{ color: '#94a3b8', fontSize: 13 }}>Select a course first</p>
                : interests.map(topic => (
                    <label key={topic} style={{ display: 'block', margin: '6px 0', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={selectedTopics.includes(topic)}
                        onChange={() => toggleTopic(topic)}
                        style={{ marginRight: 8 }}
                      />
                      {topic}
                    </label>
                  ))
              }
              {errors.topics && <p style={errStyle}>{errors.topics}</p>}
            </div>

            {/* Gender */}
            <div style={{ marginTop: 15 }}>
              <p style={{ marginBottom: 8 }}>Gender</p>
              {['Male', 'Female', 'Other'].map(g => (
                <label key={g} style={{ display: 'block', margin: '6px 0', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={form.gender === g}
                    onChange={set('gender')}
                    style={{ marginRight: 8 }}
                  />
                  {g}
                </label>
              ))}
              {errors.gender && <p style={errStyle}>{errors.gender}</p>}
            </div>

            <button type="submit" className="btn-cosmic btn-cosmic-full" style={{ marginTop: 24 }}>
              Register 🚀
            </button>
          </form>
        )}
      </div>
    </>
  );
}

const errStyle = { color: '#f87171', fontSize: 12, marginTop: -6, marginBottom: 6, paddingLeft: 4 };
