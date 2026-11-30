import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '', tags: '', image: '' });

  useEffect(() => {
    api.get(`/posts/${id}`).then(res => {
      const p = res.data;
      setForm({
        title: p.title || '',
        content: p.content || '',
        tags: (p.tags || []).join(', '),
        image: p.image || ''
      });
    });
  }, [id]);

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
    const payload = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) };
    await api.put(`/posts/${id}`, payload); // ✅ PUT, NOT POST
    navigate('/dashboard');
  };

  return (
    <div>
      <h1>Edit Post</h1>
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input type="text" name="title" value={form.title} onChange={handleChange} required />
        <label>Content</label>
        <textarea name="content" value={form.content} onChange={handleChange} required />
        <label>Tags (comma-separated)</label>
        <input type="text" name="tags" value={form.tags} onChange={handleChange} />
        <label>Current Image</label>
        {form.image && <div><img src={form.image} alt="current" width="100" /></div>}
        <label>Upload New Image</label>
        <input type="file" name="image" onChange={handleFile} />
        <button type="submit">Update Post</button>
      </form>
    </div>
  );
}