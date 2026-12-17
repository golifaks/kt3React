import { Link, useParams } from 'react-router-dom';
import { PRODUCTS } from './ProductsPage';

type ProductRouteParams = {
  id: string;
};

export function ProductDetailPage() {
  const { id } = useParams<ProductRouteParams>();
  const product = PRODUCTS.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <section>
        <h1>Товар не найден</h1>
        <p>ID из URL: {id ?? 'не указан'}</p>
        <Link to="/products">← Вернуться в каталог</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>{product.title}</h1>
      <p>ID из URL: {id}</p>
      <p>Категория: {product.category}</p>
      <p>Цена: {product.price} ₽</p>
      <Link to="/products">← Назад в каталог</Link>
    </section>
  );
}
