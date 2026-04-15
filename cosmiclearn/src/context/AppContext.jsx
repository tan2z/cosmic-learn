import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

// ── Cookie helpers ──────────────────────────────────────────
function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${date.toUTCString()};path=/`;
}

function getCookie(name) {
  const match = document.cookie
    .split('; ')
    .find(row => row.startsWith(name + '='));
  return match ? match.split('=')[1] : null;
}

function deleteCookie(name) {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`;
}

// ── Password strength validator ─────────────────────────────
export function validatePassword(password) {
  const errors = [];
  if (password.length < 8)             errors.push('At least 8 characters');
  if (!/[A-Z]/.test(password))         errors.push('One uppercase letter');
  if (!/[a-z]/.test(password))         errors.push('One lowercase letter');
  if (!/[0-9]/.test(password))         errors.push('One number');
  if (!/[^A-Za-z0-9]/.test(password))  errors.push('One special character (!@#$...)');
  return errors;
}

export function getPasswordStrength(password) {
  const score = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;
  if (score <= 2) return { label: 'Weak',   color: '#ef4444', width: '33%' };
  if (score <= 4) return { label: 'Medium', color: '#f59e0b', width: '66%' };
  return             { label: 'Strong', color: '#22c55e', width: '100%' };
}

// ── Provider ────────────────────────────────────────────────
export function AppProvider({ children }) {
  const [studentName, setStudentName] = useState(() => localStorage.getItem('studentName') || '');
  const [courseName,  setCourseName]  = useState(() => localStorage.getItem('courseName')  || '');
  const [topics,      setTopics]      = useState(() => JSON.parse(localStorage.getItem('topics'))    || []);
  const [completed,   setCompleted]   = useState(() => JSON.parse(localStorage.getItem('completed')) || []);
  const [bestScore,   setBestScore]   = useState(() => parseInt(localStorage.getItem('bestScore'))   || 0);

  // Auth state driven by cookie presence
  const [isLoggedIn,   setIsLoggedIn]   = useState(() => !!getCookie('cl_session'));
  const [isRegistered, setIsRegistered] = useState(() => !!localStorage.getItem('userEmail'));

  // Poll every 60s to detect cookie expiry
  useEffect(() => {
    const id = setInterval(() => {
      if (!getCookie('cl_session')) setIsLoggedIn(false);
    }, 60000);
    return () => clearInterval(id);
  }, []);

  // ── Register ──────────────────────────────────────────────
  const register = (data) => {
    localStorage.setItem('userEmail',    data.email);
    localStorage.setItem('userPassword', data.password);
    localStorage.setItem('studentName',  data.name);
    localStorage.setItem('courseName',   data.course);
    localStorage.setItem('topics',       JSON.stringify(data.selectedTopics));
    localStorage.removeItem('completed');
    localStorage.removeItem('bestScore');
    setStudentName(data.name);
    setCourseName(data.course);
    setTopics(data.selectedTopics);
    setCompleted([]);
    setBestScore(0);
    setIsRegistered(true);
  };

  // ── Login ─────────────────────────────────────────────────
  const login = (email, password) => {
    const storedEmail    = localStorage.getItem('userEmail');
    const storedPassword = localStorage.getItem('userPassword');
    if (email === storedEmail && password === storedPassword) {
      setCookie('cl_session', btoa(email), 7);
      setCookie('cl_user',    email,       7);
      setIsLoggedIn(true);
      return { ok: true };
    }
    return { ok: false, error: 'Invalid email or password' };
  };

  // ── Logout ────────────────────────────────────────────────
  const logout = () => {
    deleteCookie('cl_session');
    deleteCookie('cl_user');
    setIsLoggedIn(false);
  };

  // ── Progress ──────────────────────────────────────────────
  const markComplete = (topic) => {
    setCompleted(prev => {
      if (prev.includes(topic)) return prev;
      const updated = [...prev, topic];
      localStorage.setItem('completed', JSON.stringify(updated));
      return updated;
    });
  };

  const saveBestScore = (score) => {
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem('bestScore', score);
    }
  };

  const progress = topics.length > 0
    ? Math.round((completed.length / topics.length) * 100)
    : 0;

  return (
    <AppContext.Provider value={{
      studentName, courseName, topics, completed,
      bestScore, isLoggedIn, isRegistered, progress,
      register, login, logout, markComplete, saveBestScore,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
 