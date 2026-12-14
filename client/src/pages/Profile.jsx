import { useEffect, useState } from 'react';
import api from '../api';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: '', avatar: '' });

  useEffect(() => {
    api.get('/users/me').then(res => {
      setUser(res.data);
      setForm({ name: res.data.name || '', avatar: res.data.avatar || '' });
    });
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await api.put('/users/me', form);
    setUser(res.data);
    localStorage.setItem('user', JSON.stringify(res.data));
    alert('Profile updated!');
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h1>Profile</h1>
      {user.avatar && <img src={user.avatar} alt="avatar" width="100" />}
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>Total Posts: {user.postCount ?? 0}</p>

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