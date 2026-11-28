import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', avatar: '' });
  const navigate = useNavigate();
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await api.post('/auth/register', form);
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    navigate('/dashboard');
  };

  const googleSignup = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    const u = result.user;
    const res = await api.post('/auth/google-login', { name: u.displayName, email: u.email, avatar: u.photoURL, role: 'user' });
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    navigate('/dashboard');
  };

  return (
    <div>
      <h1>Signup</h1>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <label>Email</label>
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <label>Password</label>
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <label>Avatar</label>
        <input type="text" name="avatar" placeholder="Avatar" value={form.avatar} onChange={handleChange} />
        <button type="submit">Signup</button>
      </form>
      <button onClick={googleSignup}>Continue with Google</button>
      <p>Already have an account? <a href="/login">Login</a></p>
    </div>
  );
}