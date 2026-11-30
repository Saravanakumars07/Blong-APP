import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';
import "../App.css";

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await api.post('/auth/login', form);
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    navigate('/dashboard');
  };

  const googleLogin = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    const u = result.user;
    const res = await api.post('/auth/google-login', {
      name: u.displayName, email: u.email, avatar: u.photoURL, role: 'user'
    });
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input type="email" name="email" placeholder="Enter email" value={form.email} onChange={handleChange} required />

          <label>Password</label>
          <input type="password" name="password" placeholder="Enter password" value={form.password} onChange={handleChange} required />

          {/* ✅ SAME PURPLE - Inline Style Forces It */}
          <button type="submit" style={{ background: '#c084fc', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', width: '100%' }}>
            Login
          </button>

          {/* ✅ SAME PURPLE - Inline Style - CANNOT be Red Now */}
          <button 
  type="button" 
  className="btn-signup" 
  onClick={googleLogin} 
  style={{ background: '#ee0808', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', width: '100%' }}
>
  Login with Google
</button>
        </form>

       
      </div>
    </div>
  );
}