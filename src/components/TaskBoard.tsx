interface Task {
  id: number;
  title: string;
  done: boolean;
}

const TASKS: Task[] = [
  { id: 1, title: 'Настроить BrowserRouter', done: true },
  { id: 2, title: 'Динамический маршрут /products/:id', done: true },
  { id: 3, title: 'Защита /profile через PrivateRoute', done: true },
  { id: 4, title: 'Страница 404 (path="*")', done: true },
];

export function TaskBoard() {
  return (
    <ul className="task-list">
      {TASKS.map((t) => (
        <li key={t.id}>{t.done ? '✅' : '⬜'} {t.title}</li>
      ))}
    </ul>
  );
}
