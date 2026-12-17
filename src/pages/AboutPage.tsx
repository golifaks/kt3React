import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <section>
      <h1>О проекте</h1>
      <p>Демонстрация Link, NavLink, useParams, PrivateRoute и страницы 404.</p>
      <Link to="/">← На главную</Link>
    </section>
  );
}
