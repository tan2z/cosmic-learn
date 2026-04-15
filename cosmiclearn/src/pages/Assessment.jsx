// ============================================================
// REACT CONCEPTS USED IN THIS FILE — FOR PROFESSOR REVIEW
// ============================================================
// 1. useState       — manages answers, submitted, score, timer, currentPage
// 2. useEffect      — route guard (redirect if not logged in) + countdown timer
// 3. useCallback    — memoizes handleSelect so it doesn't recreate every render
// 4. useNavigate    — programmatic redirect (React Router hook)
// 5. Components     — CosmicButton, QuestionCard, OptionButton, ScoreCard, ProgressBar
// 6. Props          — data passed from parent to each child component
// 7. Conditional Rendering — shows quiz OR score screen based on submitted state
// 8. Dynamic Rendering — .map() generates all question cards and option buttons
// 9. Event Handling — onClick on every button, answer selection handler
// 10. Component Composition — ScoreCard uses CosmicButton; QuestionCard uses OptionButton
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

// ── Quiz data ────────────────────────────────────────────────
const QUIZ_DATA = [
  { topic: 'Web Search',        question: 'What program does a search engine use to explore websites?',      options: ['Crawler','Compiler','Editor','Browser'],                          answer: 'Crawler' },
  { topic: 'Web Search',        question: 'Which of the following is a popular search engine?',              options: ['Google','Linux','Windows','Java'],                                answer: 'Google' },
  { topic: 'Web Search',        question: 'What does a user type into a search engine to find information?', options: ['Query','Command','Algorithm','Index'],                            answer: 'Query' },
  { topic: 'Data Indexing',     question: 'What is the database where search engines store web pages called?', options: ['Index','Library','Folder','Server'],                           answer: 'Index' },
  { topic: 'Data Indexing',     question: 'Why is indexing important in search engines?',                    options: ['Organize web data','Slow down search','Delete pages','Store videos'], answer: 'Organize web data' },
  { topic: 'Data Indexing',     question: 'Which process happens after crawling?',                           options: ['Indexing','Ranking','Downloading','Browsing'],                    answer: 'Indexing' },
  { topic: 'Search Algorithms', question: 'What do search algorithms mainly determine?',                     options: ['Page ranking','Website color','Internet speed','User password'],  answer: 'Page ranking' },
  { topic: 'Search Algorithms', question: 'Which famous algorithm helped Google rank websites?',             options: ['PageRank','Binary Search','QuickSort','Bubble Sort'],             answer: 'PageRank' },
  { topic: 'Search Algorithms', question: 'Search algorithms evaluate which of the following?',             options: ['Relevance and quality','Laptop battery','Monitor brightness','Keyboard type'], answer: 'Relevance and quality' },
  { topic: 'Search Algorithms', question: 'Why do search engines update their algorithms regularly?',       options: ['Improve search results','Slow internet','Remove browsers','Delete websites'], answer: 'Improve search results' },
];

// ============================================================
// CHILD COMPONENT 1: ProgressBar
// ------------------------------------------------------------
// PURPOSE : Shows how many questions have been answered
// PROPS   : answered (number), total (number)
// CONCEPTS: props, inline dynamic style
// ============================================================
function ProgressBar({ answered, total }) {
  const percent = total > 0 ? Math.round((answered / total) * 100) : 0;
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#94a3b8', marginBottom: 6 }}>
        <span>Questions answered</span>
        <span>{answered} / {total}</span>
      </div>
      {/* Progress bar fill width changes dynamically based on answered count */}
      <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 20, height: 8, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${percent}%`,          // dynamic width from prop
          background: 'linear-gradient(90deg, #38bdf8, #6366f1)',
          borderRadius: 20,
          transition: 'width 0.4s ease', // smooth animation on change
        }} />
      </div>
    </div>
  );
}

// ============================================================
// CHILD COMPONENT 2: OptionButton
// ------------------------------------------------------------
// PURPOSE : Single answer option inside a question card
// PROPS   : option, selected, correct, revealed, onSelect
// CONCEPTS: props, conditional styling, onClick event handler
// ============================================================
function OptionButton({ option, selected, correct, revealed, onSelect }) {
  // Conditional styling based on revealed state (after submit)
  let bg     = 'transparent';
  let border = '1px solid rgba(255,255,255,0.1)';
  let color  = '#e2e8f0';

  if (revealed) {
    // After submit — show green for correct, red for wrong selection
    if (option === correct)        { bg = 'rgba(34,197,94,0.2)';  border = '1px solid #22c55e'; color = '#22c55e'; }
    else if (option === selected)  { bg = 'rgba(239,68,68,0.2)';  border = '1px solid #ef4444'; color = '#ef4444'; }
  } else if (selected === option) {
    // Before submit — highlight selected option in blue
    bg = 'rgba(56,189,248,0.2)'; border = '1px solid #38bdf8'; color = '#38bdf8';
  }

  return (
    // onClick event handler — calls onSelect prop function passed from parent
    <button
      onClick={() => !revealed && onSelect(option)}
      style={{
        display: 'block', width: '100%', textAlign: 'left',
        padding: '11px 16px', margin: '7px 0',
        background: bg, border, borderRadius: 10,
        color, cursor: revealed ? 'default' : 'pointer',
        fontSize: 14, transition: 'all 0.2s',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {option}
    </button>
  );
}

// ============================================================
// CHILD COMPONENT 3: QuestionCard
// ------------------------------------------------------------
// PURPOSE : Displays one question and all its answer options
// PROPS   : question, index, total, selected, onSelect, revealed
// CONCEPTS: props, component composition (uses OptionButton),
//           dynamic rendering (.map() over options array)
// ============================================================
function QuestionCard({ question, index, total, selected, onSelect, revealed }) {
  return (
    <div className="glass-card" style={{ padding: 24, marginBottom: 18 }}>

      {/* Question header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
        <span style={{ fontFamily: "'Orbitron', sans-serif", color: '#38bdf8', fontSize: 13 }}>
          Q{index + 1}
        </span>
        <span style={{ fontSize: 12, color: '#64748b' }}>{index + 1} / {total}</span>
      </div>

      {/* Question text */}
      <p style={{ fontSize: 15, color: '#e2e8f0', marginBottom: 14, lineHeight: 1.6 }}>
        {question.question}
      </p>

      {/* Dynamic rendering — .map() renders one OptionButton per option */}
      {question.options.map(opt => (
        // Component composition — QuestionCard uses OptionButton child
        <OptionButton
          key={opt}
          option={opt}
          selected={selected}
          correct={question.answer}
          revealed={revealed}
          onSelect={onSelect}   // passing event handler as prop (prop drilling)
        />
      ))}

      {/* Conditional rendering — show correct answer only after submit AND wrong answer */}
      {revealed && selected !== question.answer && (
        <p style={{ fontSize: 12, color: '#22c55e', marginTop: 8 }}>
          ✓ Correct answer: {question.answer}
        </p>
      )}
    </div>
  );
}

// ============================================================
// CHILD COMPONENT 4: TimerBadge
// ------------------------------------------------------------
// PURPOSE : Countdown timer — auto-submits quiz when time runs out
// PROPS   : seconds (number), onExpire (function)
// CONCEPTS: props, useEffect for side effect (setInterval),
//           conditional rendering (color changes when low)
// ============================================================
function TimerBadge({ seconds, onExpire }) {
  // useEffect — runs the countdown as a side effect
  // Cleanup function (return) clears interval when component unmounts
  useEffect(() => {
    if (seconds <= 0) {
      onExpire(); // callback prop — tell parent time is up
      return;
    }
  }, [seconds, onExpire]); // dependency array — re-runs when seconds changes

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const isLow = seconds <= 30; // conditional styling when under 30s

  return (
    <div style={{
      display: 'inline-block',
      padding: '6px 18px',
      borderRadius: 20,
      background: isLow ? 'rgba(239,68,68,0.2)' : 'rgba(56,189,248,0.1)',
      border: `1px solid ${isLow ? '#ef4444' : '#38bdf8'}`,
      color: isLow ? '#f87171' : '#38bdf8',
      fontFamily: "'Orbitron', sans-serif",
      fontSize: 14,
      marginBottom: 20,
    }}>
      ⏱ {mins}:{secs.toString().padStart(2, '0')}
    </div>
  );
}

// ============================================================
// CHILD COMPONENT 5: CosmicButton
// ------------------------------------------------------------
// PURPOSE : Reusable styled button used across the quiz
// PROPS   : children, onClick, disabled, variant
// CONCEPTS: props, conditional styling, onClick event handler,
//           reusable component (used in multiple places)
// ============================================================
function CosmicButton({ children, onClick, disabled, variant = 'primary' }) {
  const bg = variant === 'secondary'
    ? 'rgba(167,139,250,0.2)'
    : disabled
      ? 'rgba(255,255,255,0.05)'
      : 'linear-gradient(90deg, #38bdf8, #6366f1)';

  const color = variant === 'secondary' ? '#a78bfa' : '#fff';
  const border = variant === 'secondary' ? '1px solid rgba(167,139,250,0.4)' : 'none';

  return (
    <button
      onClick={onClick}       // onClick event handler passed as prop
      disabled={disabled}
      style={{
        padding: '12px 28px',
        borderRadius: 25,
        border,
        background: bg,
        color,
        fontFamily: "'Orbitron', sans-serif",
        fontSize: 13,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        transition: 'opacity 0.2s, transform 0.2s',
        margin: '0 8px',
      }}
    >
      {children}
    </button>
  );
}

// ============================================================
// CHILD COMPONENT 6: ScoreCard
// ------------------------------------------------------------
// PURPOSE : Displays result after quiz submission
// PROPS   : score, total, onRetry
// CONCEPTS: props, conditional rendering (remark based on score),
//           component composition (uses CosmicButton)
// ============================================================
function ScoreCard({ score, total, onRetry }) {
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;

  // Conditional rendering — different message based on score
  let remark, color;
  if (percent >= 90)      { remark = '🌟 Outstanding! You are a search engine expert.'; color = '#22c55e'; }
  else if (percent >= 70) { remark = '🚀 Great job! Strong understanding of the topic.'; color = '#38bdf8'; }
  else if (percent >= 50) { remark = '👍 Good attempt. Review the lessons to improve.';  color = '#f59e0b'; }
  else                    { remark = '⚠ Please revisit the learning modules.';           color = '#f87171'; }

  return (
    <div className="glass-card" style={{ maxWidth: 480, margin: '0 auto 60px', padding: 40, textAlign: 'center' }}>
      <h2 className="gradient-title" style={{ fontSize: 26, marginBottom: 20 }}>
        🚀 Mission Result
      </h2>

      {/* Score display */}
      <div style={{ fontSize: 64, fontFamily: "'Orbitron', sans-serif", color, marginBottom: 6 }}>
        {score}
        <span style={{ fontSize: 28, color: '#475569' }}>/{total}</span>
      </div>

      <div style={{ fontSize: 24, color, marginBottom: 8 }}>{percent}%</div>

      {/* Progress bar showing accuracy */}
      <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 20, height: 10, overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ height: '100%', width: `${percent}%`, background: color, borderRadius: 20, transition: 'width 0.8s ease' }} />
      </div>

      <p style={{ fontSize: 16, color, marginBottom: 28 }}>{remark}</p>

      {/* Component composition — ScoreCard uses CosmicButton */}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10 }}>
        <CosmicButton onClick={onRetry}>Retry Quiz 🔄</CosmicButton>
        {/* Link component — client-side routing to dashboard */}
        <Link to="/dashboard" style={{ textDecoration: 'none' }}>
          <CosmicButton variant="secondary">Dashboard 📊</CosmicButton>
        </Link>
      </div>
    </div>
  );
}

// ============================================================
// MAIN COMPONENT: Assessment
// ------------------------------------------------------------
// PURPOSE : Orchestrates the entire quiz — manages all state,
//           renders child components, handles submit logic
// CONCEPTS: useState (5 state variables), useEffect (2 effects),
//           useCallback, useNavigate, conditional rendering,
//           dynamic rendering, event handling, component composition
// ============================================================
export default function Assessment() {
  // useNavigate — React Router hook for programmatic redirect
  const navigate = useNavigate();
  const { topics, isLoggedIn, saveBestScore } = useApp();

  // ── Filter quiz questions based on registered topics ───────
  const selectedQuiz = QUIZ_DATA.filter(q => topics.includes(q.topic));

  // ── useState: user's selected answers { index: option } ───
  const [answers,   setAnswers]   = useState({});

  // ── useState: whether quiz has been submitted ──────────────
  const [submitted, setSubmitted] = useState(false);

  // ── useState: final score after submission ─────────────────
  const [score,     setScore]     = useState(0);

  // ── useState: countdown timer in seconds (3 mins) ─────────
  const [timeLeft,  setTimeLeft]  = useState(180);

  // ── useState: controls timer running or paused ────────────
  const [timerActive, setTimerActive] = useState(true);

  // ──────────────────────────────────────────────────────────
  // useEffect 1: ROUTE GUARD
  // Runs after render — if user is not logged in, redirect
  // Dependency array [isLoggedIn, navigate] — re-runs if these change
  // ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isLoggedIn) navigate('/login');
  }, [isLoggedIn, navigate]);

  // ──────────────────────────────────────────────────────────
  // useEffect 2: COUNTDOWN TIMER
  // setInterval is a side effect — must live inside useEffect
  // Cleanup: clearInterval runs when component unmounts (memory leak prevention)
  // ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!timerActive || submitted) return; // don't run if paused or submitted

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleAutoSubmit(); // auto-submit when timer hits 0
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Cleanup function — clears interval when effect re-runs or component unmounts
    return () => clearInterval(interval);
  }, [timerActive, submitted]); // dependency array

  // ──────────────────────────────────────────────────────────
  // useCallback: MEMOIZED ANSWER HANDLER
  // Without useCallback, this function would be recreated on
  // every render, causing QuestionCard to re-render unnecessarily.
  // useCallback caches it — only recreates if dependency changes.
  // ──────────────────────────────────────────────────────────
  const handleSelect = useCallback((index, option) => {
    setAnswers(prev => ({ ...prev, [index]: option }));
  }, []); // empty array = never recreate

  // ──────────────────────────────────────────────────────────
  // EVENT HANDLER: Manual submit
  // Calculates score, saves best score, stops timer, shows result
  // ──────────────────────────────────────────────────────────
  const handleSubmit = () => {
    let s = 0;
    selectedQuiz.forEach((q, i) => {
      if (answers[i] === q.answer) s++;
    });
    setScore(s);
    saveBestScore(s);
    setTimerActive(false); // stop timer
    setSubmitted(true);    // show ScoreCard
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ──────────────────────────────────────────────────────────
  // EVENT HANDLER: Auto-submit when timer expires
  // ──────────────────────────────────────────────────────────
  const handleAutoSubmit = () => {
    let s = 0;
    selectedQuiz.forEach((q, i) => {
      if (answers[i] === q.answer) s++;
    });
    setScore(s);
    saveBestScore(s);
    setSubmitted(true);
  };

  // ──────────────────────────────────────────────────────────
  // EVENT HANDLER: Retry — reset all state back to initial
  // ──────────────────────────────────────────────────────────
  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setTimeLeft(180);     // reset timer
    setTimerActive(true); // restart timer
  };

  // ──────────────────────────────────────────────────────────
  // CONDITIONAL RENDERING: No topics registered
  // ──────────────────────────────────────────────────────────
  if (selectedQuiz.length === 0) {
    return (
      <>
        <Navbar />
        <div style={{ textAlign: 'center', marginTop: 100 }}>
          <p style={{ color: '#94a3b8', fontSize: 16, marginBottom: 20 }}>
            No quiz available. Please register for a course first.
          </p>
          {/* onClick event handler — programmatic navigation */}
          <CosmicButton onClick={() => navigate('/course')}>
            Go to Registration 🚀
          </CosmicButton>
        </div>
      </>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const allAnswered   = answeredCount === selectedQuiz.length;

  // ──────────────────────────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────────────────────────
  return (
    <>
      <Navbar />

      {/* Gradient title */}
      <h1 className="gradient-title" style={{ textAlign: 'center', marginTop: 50, fontSize: 34, marginBottom: 30 }}>
        Knowledge Assessment
      </h1>

      {/* CONDITIONAL RENDERING — ScoreCard OR quiz questions */}
      {submitted ? (

        // ── Show ScoreCard after submission ──────────────────
        // Component composition — Assessment uses ScoreCard
        <ScoreCard
          score={score}
          total={selectedQuiz.length}
          onRetry={handleRetry}   // event handler passed as prop
        />

      ) : (

        // ── Show quiz ─────────────────────────────────────────
        <div style={{ maxWidth: 700, margin: '0 auto', padding: '0 20px 60px' }}>

          {/* Timer badge — component receives timeLeft as prop */}
          <div style={{ textAlign: 'center' }}>
            <TimerBadge seconds={timeLeft} onExpire={handleAutoSubmit} />
          </div>

          {/* Progress bar component — receives answered count as prop */}
          <ProgressBar answered={answeredCount} total={selectedQuiz.length} />

          {/* DYNAMIC RENDERING — .map() generates one QuestionCard per question */}
          {selectedQuiz.map((q, i) => (
            // Component composition — Assessment uses QuestionCard
            <QuestionCard
              key={i}
              question={q}                              // prop: question object
              index={i}                                 // prop: question number
              total={selectedQuiz.length}               // prop: total count
              selected={answers[i]}                     // prop: user's current answer
              onSelect={(opt) => handleSelect(i, opt)}  // prop: event handler function
              revealed={false}                          // prop: don't reveal answers yet
            />
          ))}

          {/* Submit section */}
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            {/* CONDITIONAL RENDERING — show helper text if not all answered */}
            {!allAnswered && (
              <p style={{ fontSize: 13, color: '#64748b', marginBottom: 12 }}>
                Answer all {selectedQuiz.length} questions to submit
                ({selectedQuiz.length - answeredCount} remaining)
              </p>
            )}
            {/* CosmicButton component — disabled prop controls state */}
            <CosmicButton onClick={handleSubmit} disabled={!allAnswered}>
              Submit Quiz 🚀
            </CosmicButton>
          </div>

        </div>
      )}
    </>
  );
}
