import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <section>
      <h1>Главная</h1>
      <p>Учебное SPA с клиентской маршрутизацией (React Router v6).</p>
      <Link to="/products">Перейти в каталог →</Link>
    </section>
  );
}
