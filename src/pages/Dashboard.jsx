import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  useEffect(()=>{
    api.get('/users/me').then(res=>setUser(res.data));
    api.get('/users/me/posts').then(res=>setPosts(res.data));
  },[]);
  if(!user) return <p>Loading...</p>;
  return (
    <div>
      <h1>Dashboard</h1>
      {user.avatar && <img src={user.avatar} alt="avatar" width="100" />}
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>Role: {user.role}</p>
      <p>Posts: {user.postCount ?? posts.length}</p>
      <Link to="/create">Create Post</Link>
      <h2>My Posts</h2>
      {posts.map(p=>(
        <div key={p._id}>
          <h3>{p.title}</h3>
          <Link to={`/post/${p._id}`}>View</Link>
          <Link to={`/edit/${p._id}`}>Edit</Link>
        </div>
      ))}
    </div>
  );
}