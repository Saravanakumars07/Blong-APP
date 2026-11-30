import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

export default function PostView() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');

  const load = async () => {
    const p = await api.get(`/posts/${id}`);
    setPost(p.data);
    const c = await api.get(`/posts/${id}/comments`);
    setComments(c.data);
  };

  useEffect(() => { load(); }, [id]);

  const like = async () => {
    await api.post(`/posts/${id}/like`);
    load();
  };

  const addComment = async e => {
    e.preventDefault();
    if (!text.trim()) return;
    await api.post(`/posts/${id}/comments`, { text });
    setText('');
    load();
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h1>{post.title}</h1>
      {post.image && <img src={post.image} alt={post.title} width="100%" />}
      <p>{post.content}</p>
      <p>{post.tags?.map(t => `#${t} `)}</p>
      <p>By {post.author?.name}</p>

      <button onClick={like}>Like ({post.likes?.length ?? post.likes ?? 0})</button>

      <h3>Comments ({comments.length})</h3>
      {comments.map(c => (
        <div key={c._id}>
          <b>{c.author?.name}: </b>{c.text}
        </div>
      ))}

      <form onSubmit={addComment}>
        <input
          type="text"
          placeholder="Add a comment..."
          value={text}
          onChange={e => setText(e.target.value)}
          required
        />
        <button type="submit">Add Comment</button>
      </form>
    </div>
  );
}