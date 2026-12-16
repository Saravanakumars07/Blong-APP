import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/me/posts')
      .then(res => setPosts(res.data))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    await api.delete(`/posts/${id}`);
    setPosts(posts.filter(p => p._id !== id));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>My Posts</h1>
        <Link to="/create">+ Create Post</Link>
      </div>
      {posts.length === 0 ? (
        <p>You have no posts yet.</p>
      ) : (
        posts.map(p => (
          <div key={p._id}>
            <h3>{p.title}</h3>
            <p>{p.content?.slice(0, 100)}</p>
            <Link to={`/post/${p._id}`}>View</Link>
            {' | '}
            <Link to={`/edit/${p._id}`}>Edit</Link>
            {' | '}
            <button onClick={() => handleDelete(p._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}