import { Link } from 'react-router-dom';

export default function Navbar() {
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <nav className="navbar">
      <span className="navbar-brand">MedNLP <span role="img" aria-label="stethoscope">🩺</span></span>
      <ul className="navbar-links">
        <li><Link to="/dashboard" className="nav-link">Dashboard</Link></li>
        <li><Link to="/upload" className="nav-link">Upload</Link></li>
        <li><Link to="/history" className="nav-link">History</Link></li>
        {token ? (
          <li><button onClick={handleLogout} className="nav-button">Logout</button></li>
        ) : (
          <>
            <li><Link to="/login" className="nav-link">Login</Link></li>
            <li><Link to="/register" className="nav-link">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}
