import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section>
      <h1>404 — Страница не найдена</h1>
      <p>Такого маршрута не существует.</p>
      <Link to="/">← На главную</Link>
    </section>
  );
}
