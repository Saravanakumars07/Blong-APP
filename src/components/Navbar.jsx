import { NavLink, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav>
      <NavLink to="/">Blog App</NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        {!user && <NavLink to="/login">Login</NavLink>}
        {!user && <NavLink to="/signup">Signup</NavLink>}
        {user && <NavLink to="/dashboard">Dashboard</NavLink>}
        {user && <NavLink to="/create">Create Post</NavLink>}
        {user && <NavLink to="/profile">Profile</NavLink>}
        {user && <span>{user.name}</span>}
        {user && <button onClick={logout}>Logout</button>}
      </div>
    </nav>
  );
}