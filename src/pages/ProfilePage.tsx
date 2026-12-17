import { useAuth } from '../context/AuthContext';

export function ProfilePage() {
  const { user } = useAuth();
  return (
    <section>
      <h1>Личный кабинет</h1>
      <p>Страница доступна только авторизованным пользователям.</p>
      <p>Пользователь: <b>{user}</b></p>
    </section>
  );
}
