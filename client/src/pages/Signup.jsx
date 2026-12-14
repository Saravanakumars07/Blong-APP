import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';
import "../App.css"

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', avatar: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  // Avatar - Choose File -> base64
  const handleFile = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm(prev => ({ ...prev, avatar: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/register', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/'); // ✅ FIXED - was /dashboard (does not exist), now goes to Home
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  // ✅ ADDED - Was missing in your code
  const handleGoogle = async () => {
    setError('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const res = await api.post('/auth/google', {
        name: user.displayName,
        email: user.email,
        avatar: user.photoURL,
      });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/');
    } catch (err) {
      console.log(err);
      setError('Google signup failed.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Sign Up</h1>

        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <label>Avatar (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
          />
          {form.avatar && <img src={form.avatar} alt="preview" className="avatar-preview" />}

          <button type="submit" className="btn-signup" disabled={loading}>
            {loading ? 'Signing up...' : 'Sign Up'}
          </button>

          <button className="btn-google" onClick={handleGoogle}>
  Sign Up with Google
</button>
        </form>
      </div>
    </div>
  );
}