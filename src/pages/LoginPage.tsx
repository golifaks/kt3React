import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface LocationState {
  from?: {
    pathname: string;
    search?: string;
    hash?: string;
  };
}

export function LoginPage() {
  const [username, setUsername] = useState('');
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as LocationState | null;
  const from = state?.from
    ? state.from.pathname + (state.from.search ?? '') + (state.from.hash ?? '')
    : '/';

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;
    login(trimmed);
    navigate(from, { replace: true });
  };

  return (
    <section>
      <h1>Вход</h1>
      <p>После входа вернём на исходную страницу.</p>
      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Введите логин"
        />
        <button type="submit">Войти</button>
      </form>
    </section>
  );
}
