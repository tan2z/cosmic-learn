// Concepts: NavLink (active class auto-applied), useLocation hook, conditional rendering

import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const location   = useLocation();   // useLocation hook - knows current path
  const { isLoggedIn } = useApp();

  const links = [
    { to: '/',           label: 'HOME' },
    { to: '/course',     label: 'COURSE' },
    { to: '/learning',   label: 'LEARNING' },
    { to: '/assessment', label: 'ASSESSMENT' },
    { to: '/feedback',   label: 'FEEDBACK' },
    ...(isLoggedIn ? [{ to: '/dashboard', label: 'DASHBOARD' }] : []),
  ];

  return (
    <nav className="navbar">
      <ul>
        {links.map(link => (
          <li key={link.to}>
            {/* NavLink automatically adds 'active' class when route matches */}
            <NavLink
              to={link.to}
              end={link.to === '/'}
              style={({ isActive }) => ({
                color: isActive ? '#38bdf8' : '#cbd5f5',
                textDecoration: 'none',
                fontFamily: "'Orbitron', sans-serif",
                letterSpacing: '1px',
                fontSize: '14px',
                transition: 'color 0.3s',
                borderBottom: isActive ? '2px solid #38bdf8' : '2px solid transparent',
                paddingBottom: 2,
              })}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
