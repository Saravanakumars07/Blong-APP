import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';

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
    const res = await api.post('/auth/google-login', { name: u.displayName, email: u.email, avatar: u.photoURL, role: 'user' });
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    navigate('/dashboard');
  };
  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <label>Password</label>
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button type="submit">Login</button>
      </form>
      <button type ="button" onClick={() => navigate('/signup')}>Signup</button>
      <p><button onClick={googleLogin}>Sign in with Google</button>
       </p>
    </div>
  );
}