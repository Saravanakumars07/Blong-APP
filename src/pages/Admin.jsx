import { useEffect, useState } from 'react';
import api from '../api';
export default function Admin() {
  const [posts, setPosts] = useState([]);
  useEffect(()=>{ api.get('/posts/').then(res=>setPosts(res.data)); },[]);
  const deletePost = async id => { await api.delete(`/posts/${id}`); setPosts(posts.filter(p=>p._id!==id)); };
  return (
    <div>
      <h1>Admin Panel</h1>
      <h2>All Posts</h2>
      {posts.map(p=>(
        <div key={p._id}>
          <h3>{p.title}</h3>
          <p>By {p.author?.name}</p>
          <button onClick={()=>deletePost(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}