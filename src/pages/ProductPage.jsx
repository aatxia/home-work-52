import { useParams, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { addToCart } from '../features/cart/model/cartSlice';
import { toggleFavorite } from '../features/favorites/model/favoritesSlice';
import { formatPrice } from '../utils/helpers';
import { Button } from '../components/Button';

export const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const product = useAppSelector((state) => state.products.items.find((p) => p.id === id));
  const favorites = useAppSelector((state) => state.favorites.items);
  const isFavorite = product ? favorites.includes(product.id) : false;

  if (!product) {
    return (
      <div className="page-wrap page-center">
        <div className="ink-panel error-panel">
          <h1 className="error-page__title">404 — Том зник</h1>
          <Button onClick={() => navigate('/')}>На головну</Button>
        </div>
      </div>
    );
  }

  const discount = product.discount ?? 0;

  return (
    <article className="product-page">
      <div className="product-toolbar">
        <Button variant="secondary" size="sm" onClick={() => navigate(-1)}>
          ← Назад
        </Button>
        <button
          type="button"
          onClick={() => dispatch(toggleFavorite(product.id))}
          className={`comic-press product-fav-toggle ${isFavorite ? 'product-fav-toggle--active fav-btn--active' : ''}`}
          aria-label="Улюблене"
        >
          {isFavorite ? '♥ Улюблене' : '♡ В улюблене'}
        </button>
      </div>

      <div className="product-layout">
        <div className="product-cover">
          <img src={product.coverUrl} alt={product.title} className="product-cover__img" />
          {product.isRare && (
            <span className="product-cover__rare badge-tremble">Ultra Rare</span>
          )}
        </div>

        <div className="product-info">
          <div>
            <p className="product-info__genre">{product.genre}</p>
            <h1 className="product-info__title">{product.title}</h1>
            <p className="product-info__author">Автор: {product.author}</p>
          </div>

          <p className="product-info__desc">
            Ексклюзивне видання InkRealm.
            {product.isDigital ? ' Миттєвий доступ після покупки.' : ' Доставка 3–5 днів.'}
          </p>

          {discount > 0 && (
            <p className="product-info__sale badge-tremble">Знижка {discount}%</p>
          )}

          <div className="product-info__buy">
            <span className="product-info__price">{formatPrice(product.price)}</span>
            <Button size="lg" grow onClick={() => dispatch(addToCart(product))}>
              Додати в кошик
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};
