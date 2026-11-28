// CreatePost.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
export default function CreatePost() {
  const [form, setForm] = useState({ title: '', content: '', tags: '', image: '' });
  const navigate = useNavigate();
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async e => {
    e.preventDefault();
    const payload = { ...form, tags: form.tags.split(',').map(t=>t.trim()).filter(Boolean) };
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
        <label>Tags</label>
        <input type="text" name="tags" placeholder="Tags" value={form.tags} onChange={handleChange} />
        <label>Image</label>
        <input type="text" name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />
        <button type="submit">Create Post</button>
      </form>
    </div>
  );
}

// EditPost.jsx - Same form, but pre-fill + POST to /posts/:id
// Change handleSubmit to: await api.post(`/posts/${id}`, payload); navigate(`/post/${id}`);