import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
const app = express();
app.use(cors());
app.use(express.json());
const SECRET = 'blog-secret-key';
let users = [];
let posts = [];
let comments = [];
const newId = (p) => `${p}_${Date.now()}_${Math.random().toString(36).slice(2,7)}`;
const toUser = (u) => ({ id: u._id, _id: u._id, name: u.name, email: u.email, avatar: u.avatar, role: u.role });
const toPostRaw = (p) => ({ _id: p._id, title: p.title, content: p.content, tags: p.tags, image: p.image, author: p.author, likes: p.likes, comments: p.comments, createdAt: p.createdAt, updatedAt: p.updatedAt });
const toPostPop = (p) => {
  const a = users.find(u => u._id === p.author);
  return { ...toPostRaw(p), author: a ? { _id: a._id, name: a.name, email: a.email, avatar: a.avatar } : { _id: p.author } };
};
function auth(req, res, next) {
  const h = req.headers.authorization;
  if (!h) return res.status(401).json({ message: 'No token' });
  try { req.userId = jwt.verify(h.split(' ')[1], SECRET).id; next(); }
  catch { return res.status(401).json({ message: 'Invalid token' }); }
}
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, avatar } = req.body;
  if (users.find(u => u.email === email)) return res.status(400).json({ message: 'User exists' });
  const hash = await bcrypt.hash(password || '12345678', 10);
  const u = { _id: newId('user'), name, email, password: hash, avatar: avatar || '', role: 'user' };
  users.push(u);
  res.status(201).json({ user: toUser(u), token: jwt.sign({ id: u._id }, SECRET) });
});
app.post('/api/auth/google-login', (req, res) => {
  const { name, email, avatar, role } = req.body;
  let u = users.find(x => x.email === email);
  if (!u) { u = { _id: newId('user'), name, email, password: '', avatar: avatar || '', role: role || 'user' }; users.push(u); }
  else { u.name = name; u.avatar = avatar; }
  res.status(200).json({ user: toUser(u), token: jwt.sign({ id: u._id }, SECRET) });
});
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const u = users.find(x => x.email === email);
  if (!u) return res.status(400).json({ message: 'Invalid credentials' });
  if (u.password) { const ok = await bcrypt.compare(password, u.password); if (!ok) return res.status(400).json({ message: 'Invalid credentials' }); }
  res.status(200).json({ user: toUser(u), token: jwt.sign({ id: u._id }, SECRET) });
});
app.post('/api/posts', auth, (req, res) => {
  const { title, content, tags, image } = req.body;
  const p = { _id: newId('post'), title, content, tags: tags || [], image: image || '', author: req.userId, likes: [], comments: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  posts.push(p);
  res.status(201).json(toPostRaw(p));
});
app.get('/api/posts', (req, res) => res.json(posts.map(toPostPop)));
app.get('/api/posts/:id', (req, res) => {
  const p = posts.find(x => x._id === req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(toPostPop(p));
});
app.put('/api/posts/:id', auth, (req, res) => {
  const p = posts.find(x => x._id === req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  Object.assign(p, req.body, { updatedAt: new Date().toISOString() });
  res.json(toPostRaw(p));
});
app.delete('/api/posts/:id', auth, (req, res) => {
  posts = posts.filter(x => x._id !== req.params.id);
  comments = comments.filter(c => c.post !== req.params.id);
  res.json({ message: 'Post deleted successfully' });
});
app.post('/api/posts/:id/like', auth, (req, res) => {
  const p = posts.find(x => x._id === req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  if (!p.likes.includes(req.userId)) p.likes.push(req.userId);
  res.json({ message: 'Post liked', totalLikes: p.likes.length });
});
app.post('/api/posts/:id/comments', auth, (req, res) => {
  const c = { _id: newId('comment'), text: req.body.text, post: req.params.id, author: req.userId, createdAt: new Date().toISOString() };
  comments.push(c);
  const p = posts.find(x => x._id === req.params.id);
  if (p) p.comments.push(c._id);
  res.status(201).json(c);
});
app.get('/api/posts/:id/comments', (req, res) => res.json(comments.filter(c => c.post === req.params.id)));
app.delete('/api/comments/:id', auth, (req, res) => {
  comments = comments.filter(c => c._id !== req.params.id);
  res.json({ message: 'Comment deleted successfully' });
});
app.get('/api/users/me', auth, (req, res) => {
  const u = users.find(x => x._id === req.userId);
  if (!u) return res.status(404).json({ message: 'Not found' });
  res.json({ ...toUser(u), postCount: posts.filter(p => p.author === u._id).length });
});
app.put('/api/users/me', auth, (req, res) => {
  const u = users.find(x => x._id === req.userId);
  Object.assign(u, req.body);
  res.json(toUser(u));
});
app.get('/api/users/me/posts', auth, (req, res) => res.json(posts.filter(p => p.author === req.userId).map(toPostPop)));
app.get('/api/users/:id', (req, res) => {
  const u = users.find(x => x._id === req.params.id);
  if (!u) return res.status(404).json({ message: 'Not found' });
  res.json({ ...toUser(u), postCount: posts.filter(p => p.author === u._id).length });
});
app.listen(5000, () => console.log('Server on 5000'));