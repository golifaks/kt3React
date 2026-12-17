import { Link } from 'react-router-dom';

export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
}

export const PRODUCTS: Product[] = [
  { id: 1, title: 'Кроссовки Runner', price: 7500, category: 'shoes' },
  { id: 2, title: 'Футболка Basic', price: 1500, category: 'clothes' },
  { id: 3, title: 'Рюкзак City', price: 4500, category: 'accessories' },
];

export function ProductsPage() {
  return (
    <section>
      <h1>Каталог товаров</h1>
      <ul>
        {PRODUCTS.map((p) => (
          <li key={p.id}>
            <Link to={'/products/' + p.id}>
              {p.title} — {p.price} ₽
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
