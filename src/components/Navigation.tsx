import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Navigation() {
  const { isAuthenticated, user, logout } = useAuth();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'nav-link active-link' : 'nav-link';

  return (
    <header className="navbar">
      <nav className="nav-links">
        <NavLink to="/" className={linkClass} end>Главная</NavLink>
        <NavLink to="/tasks" className={linkClass}>Задачи</NavLink>
        <NavLink to="/products" className={linkClass}>Каталог</NavLink>
        <NavLink to="/about" className={linkClass}>О проекте</NavLink>
        <NavLink to="/profile" className={linkClass}>Профиль</NavLink>
      </nav>
      <div className="auth-area">
        {isAuthenticated ? (
          <>
            <span className="user-badge">{user}</span>
            <button type="button" onClick={logout} className="btn-outline">Выйти</button>
          </>
        ) : (
          <Link to="/login" className="nav-link">Войти</Link>
        )}
      </div>
    </header>
  );
}
