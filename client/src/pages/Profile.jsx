import { useEffect, useState } from 'react';
import api from '../api';

export default function Profile() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user') || 'null'); }
    catch { return null; }
  });
  const [form, setForm] = useState(() => {
    try {
      const s = JSON.parse(localStorage.getItem('user') || 'null');
      return { name: s?.name || '', avatar: s?.avatar || '' };
    } catch { return { name: '', avatar: '' }; }
  });

  // Read directly from localStorage on EVERY render - no waiting for API
  const savedRaw = localStorage.getItem('user') || '';
  let saved = null;
  try { saved = JSON.parse(savedRaw); } catch {}

  const displayUser = user || saved;

  useEffect(() => {
    api.get('/users/me').then(res => {
      setUser(res.data);
      setForm({ name: res.data.name || '', avatar: res.data.avatar || '' });
      localStorage.setItem('user', JSON.stringify(res.data));
    }).catch(() => {});
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await api.put('/users/me', form);
    setUser(res.data);
    localStorage.setItem('user', JSON.stringify(res.data));
    alert('Profile updated!');
  };

  if (!displayUser) return <p>Loading...</p>;

  return (
    <div>
      <h1>Profile</h1>
      {displayUser.avatar && <img src={displayUser.avatar} alt="avatar" width="100" />}
      <h2>{displayUser.name}</h2>
      <p>{displayUser.email}</p>
      <p>{displayUser.email}</p>
      <p>Total Posts: {displayUser.postCount ?? 0}</p>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <label>Avatar URL</label>
        <input type="text" name="avatar" placeholder="Avatar URL" value={form.avatar} onChange={handleChange} />
        <button type="submit">Update Profile</button>
      </form>
    </div>
  );
}