import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { addToCart } from '../../cart/model/cartSlice';
import { toggleFavorite } from '../../favorites/model/favoritesSlice';
import { formatPrice } from '../../../utils/helpers';

export const ProductCard = ({ product, index = 0, animate = false }) => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites.items);
  const isFavorite = favorites.includes(product.id);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleFavorite(product.id));
  };

  const cardClass = animate ? 'ink-card catalog-card' : 'ink-card';

  return (
    <Link
      to={`/product/${product.id}`}
      className={cardClass}
      style={animate ? { '--card-i': index } : undefined}
    >
      <div className="ink-card__media">
        <button
          type="button"
          onClick={handleFavorite}
          className={`fav-btn ${isFavorite ? 'fav-btn--active badge-tremble' : ''}`}
          aria-label={isFavorite ? 'Прибрати з улюблених' : 'Додати в улюблені'}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
        <img src={product.coverUrl} alt={product.title} className="ink-card-img" />
        <div className="ink-card__badges">
          {product.isDigital && (
            <span className="ink-card__badge ink-card__badge--digital">Digital</span>
          )}
          {product.isRare && (
            <span className="ink-card__badge ink-card__badge--rare badge-tremble">Ultra Rare</span>
          )}
          {(product.discount ?? 0) > 0 && (
            <span className="ink-card__badge ink-card__badge--sale badge-tremble">
              -{product.discount}%
            </span>
          )}
        </div>
      </div>

      <div className="ink-card__body">
        <p className="ink-card__genre">{product.genre}</p>
        <h3 className="ink-card__title">{product.title}</h3>
        <p className="ink-card__author">{product.author}</p>
        <div className="ink-card__footer">
          <span className="ink-card__price">{formatPrice(product.price)}</span>
          <button type="button" onClick={handleAdd} className="comic-press-primary px-3 py-2 text-xs">
            В кошик
          </button>
        </div>
      </div>
    </Link>
  );
};
