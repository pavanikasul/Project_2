import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Users, BarChart2, Settings, LogOut, Menu, X, User, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const toggleSidebar = () => setIsOpen(!isOpen);
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('light-theme');
  };

  if (!token) return null; // Don't show sidebar on login/register

  const userName = localStorage.getItem('userName') || 'User';

  const mainNav = [
    { name: 'Workspace', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Registration', path: '/register', icon: <User size={20} /> },
    { name: 'Patient Records', path: '/patients', icon: <Users size={20} /> },
    { name: 'Analysis History', path: '/history', icon: <FileText size={20} /> },
  ];

  return (
    <>
      <div className="mobile-header">
        <div className="sidebar-brand" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJtDvvQA7L8SOZbL9ryhBVNpfMXzR-ngRJ9g&s" alt="Apexium Logo" style={{ height: '24px', width: 'auto', borderRadius: '4px' }} />
            <span>MedNLP <span role="img" aria-label="brain">🧠</span></span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.55rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '2px' }}>
            <span>POWERED BY</span>
            <span style={{ color: 'var(--primary)', fontWeight: 800 }}>APEXIUM</span>
          </div>
        </div>
        <button onClick={toggleSidebar} style={{ background: 'none', border: 'none', color: 'white' }}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        <motion.aside 
          className={`sidebar ${isOpen ? 'open' : ''}`}
          initial={{ x: -260 }}
          animate={{ x: 0 }}
          exit={{ x: -260 }}
          transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
          style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}
        >
          <div className="sidebar-brand" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%' }}>
              <div style={{ display: 'flex' }}>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJtDvvQA7L8SOZbL9ryhBVNpfMXzR-ngRJ9g&s" alt="Apexium Logo" style={{ height: '32px', width: 'auto', borderRadius: '4px' }} />
              </div>
              <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>MedNLP</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', alignSelf: 'flex-start', marginLeft: '3.25rem', fontSize: '0.65rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              <span>POWERED BY</span>
              <span style={{ color: '#8b5cf6', fontWeight: 800 }}>APEXIUM</span>
            </div>
          </div>
          
          <div style={{ marginBottom: '1.5rem', marginTop: '1rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Menu</span>
          </div>

          <ul className="sidebar-links" style={{ flex: 1 }}>
            {mainNav.map((item) => (
              <li key={item.path}>
                <NavLink 
                  to={item.path} 
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="sidebar-footer" style={{ borderTop: '1px solid var(--surface-border)', paddingTop: '1.5rem', marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            
            <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setIsOpen(false)}>
              <Settings size={20} />
              <span>Settings</span>
            </NavLink>

            <div className="nav-item" onClick={toggleTheme}>
              {isDarkMode ? <Sun size={20} color="#fcd34d" /> : <Moon size={20} />}
              <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </div>

            <div style={{ margin: '1rem 0', height: '1px', background: 'var(--surface-border)' }}></div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(14,165,233,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                <User size={20} />
              </div>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <p style={{ margin: 0, fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{userName}</p>
              </div>
              <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.5rem', borderRadius: '8px', display: 'flex' }} title="Logout">
                <LogOut size={18} />
              </button>
            </div>
            
          </div>
        </motion.aside>
      </AnimatePresence>
    </>
  );
}
