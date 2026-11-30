import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [tag, setTag] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/posts/?search=${search}&tag=${tag}`);
      setPosts(res.data);
    } catch (err) {
      console.log("API Error:", err);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [search, tag]);

  return (
    <div className="home-container">
      <h1>Explore Posts</h1>

      <div className="search-row">
        <input
          type="text"
          name="search"
          placeholder="Search by keyword..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <input
          type="text"
          name="tag"
          placeholder="Filter by tags (comma-separated)"
          value={tag}
          onChange={e => setTag(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="no-posts">Loading...</p>
      ) : posts.length === 0 ? (
        <p className="no-posts">No posts found.</p>
      ) : (
        posts.map(p => (
          <div key={p._id} className="post-card">
            <h2>{p.title}</h2>
            {p.image && <img src={p.image} alt={p.title} width="200" />}
            <p>{p.content?.slice(0, 100)}</p>
            <p>{p.tags?.join(', ')}</p>
            <p>By {p.author?.name}</p>
            <Link to={`/post/${p._id}`}>View Post</Link>
          </div>
        ))
      )}
    </div>
  );
}