import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
export default function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [tag, setTag] = useState('');
  const fetchPosts = async () => {
    const res = await api.get(`/posts/?search=${search}&tag=${tag}`);
    setPosts(res.data);
  };
  useEffect(()=>{ fetchPosts(); }, []);
  return (
    <div>
      <h1>Home</h1>
      <input type="text" name="search" placeholder="Search posts..." value={search} onChange={e=>setSearch(e.target.value)} />
    {/* <button onClick={fetchPosts}>Search</button>*/}
      
      <input type="text" name="tag" placeholder="Filter by tag" value={tag} onChange={e=>setTag(e.target.value)} /> 
      {/* <button onClick={fetchPosts}>Filter</button> */}
      {posts.map(p=>(
        <div key={p._id}>
          <h2>{p.title}</h2>
          {p.image && <img src={p.image} alt={p.title} width="200" />}
          <p>{p.content?.slice(0,100)}</p>
          <p>{p.tags?.join(', ')}</p>
          <p>By {p.author?.name}</p>
          <Link to={`/post/${p._id}`}>View Post</Link>
        </div>
      ))}
    </div>
  );
}