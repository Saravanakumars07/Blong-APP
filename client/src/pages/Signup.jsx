import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', avatar: '' });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  // For Choose File in screenshot - convert file to base64
  const handleFile = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm(prev => ({ ...prev, avatar: reader.result }));
    reader.readAsDataURL(file);
  };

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
    const res = await api.post('/auth/google-login', {
      name: u.displayName, email: u.email, avatar: u.photoURL, role: 'user'
    });
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    navigate('/dashboard');
  };

  return (
    <div>
      <h1>Sign Up</h1>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />

        <label>Email</label>
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />

        <label>Password</label>
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />

        <label>Avatar (optional)</label>
        <input type="file" name="avatar" onChange={handleFile} />

        <button type="submit">Sign Up</button>
        <button type="button" onClick={googleSignup}>Sign Up with Google</button>
      </form>
    
    </div>
  );
}