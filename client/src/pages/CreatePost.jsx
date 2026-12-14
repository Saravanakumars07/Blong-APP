import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function CreatePost() {
  const [form, setForm] = useState({ title: '', content: '', tags: '', image: '' });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm(prev => ({ ...prev, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const payload = {
      ...form,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean)
    };
    await api.post('/posts/', payload);
    navigate('/dashboard');
  };

  return (
    <div>
      <h1>Create Post</h1>
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input type="text" name="title" placeholder="Title" value={form.title} onChange={handleChange} required />

        <label>Content</label>
        <textarea name="content" placeholder="Content" value={form.content} onChange={handleChange} required />

        <label>Tags (comma-separated)</label>
        <input type="text" name="tags" placeholder="Tags" value={form.tags} onChange={handleChange} />

        <label>Image</label>
        <input type="file" name="image" onChange={handleFile} />

        <button type="submit">Create Post</button>
      </form>
    </div>
  );
}