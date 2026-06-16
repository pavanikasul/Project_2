import { useState } from 'react';
import api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/register', form);
      localStorage.setItem('token', data.token);
      if (data.user?.name) {
        localStorage.setItem('userName', data.user.name);
      }
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message;
      if (msg === 'User already exists') {
        alert('You are already registered! Please login with your credentials.');
        navigate('/login');
      } else {
        alert(msg || 'Registration failed');
      }
    }
  };

  return (
    <section className="register">
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name}
               onChange={handleChange} required />
        <input name="email" placeholder="Email" type="email"
               value={form.email} onChange={handleChange} required />
        <input name="password" placeholder="Password" type="password"
               value={form.password} onChange={handleChange} required />
        <button type="submit">Create Account</button>
        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)' }}>Log In</Link>
        </p>
      </form>
    </section>
  );
}

