import { Link, useNavigate } from 'react-router-dom';
export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const logout = () => { localStorage.clear(); navigate('/login'); };
  return (
    <nav>
      <Link to="/">Blog App</Link>
      <Link to="/">Home</Link>
      {user ? <>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/create">Create Post</Link>
        {user.role === 'admin' && <Link to="/admin">Admin</Link>}
        <span>{user.name}</span>
        <button onClick={logout}>Logout</button>
      </> : <>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </>}
    </nav>
  );
}