import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { AuthForm } from '../features/auth/components/AuthForm';
import { logout } from '../features/auth/model/authSlice';
import { OrderItem } from '../features/orders/components/OrderItem';
import { Button } from '../components/Button';

export const ProfilePage = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { history } = useAppSelector((state) => state.orders);
  const favoriteIds = useAppSelector((state) => state.favorites.items);
  const products = useAppSelector((state) => state.products.items);
  const favoriteProducts = products.filter((p) => favoriteIds.includes(p.id));

  if (!user) {
    return (
      <div className="profile-page profile-page--guest">
        <h1 className="profile-page__title">Профіль</h1>
        <AuthForm />
      </div>
    );
  }

  return (
    <div className="profile-page">
      <header className="profile-header">
        <div className="profile-header__main">
          <img src={user.avatar} alt="" className="profile-header__avatar" />
          <div className="profile-header__info">
            <h1 className="profile-header__name">{user.name}</h1>
            <p className="profile-header__role">{user.role}</p>
            <p className="profile-header__email">{user.email}</p>
          </div>
        </div>
        <Button variant="secondary" onClick={() => dispatch(logout())}>
          Вийти
        </Button>
      </header>

      <div className="profile-grid">
        <div className="profile-panel profile-panel--accent">
          <h2 className="profile-panel__title">Статистика</h2>
          <ul className="profile-panel__list">
            <li>Томів: {user.stats.chaptersRead}</li>
            <li>Відгуків: {user.stats.reviews}</li>
          </ul>
        </div>

        <div className="profile-panel">
          <h2 className="profile-panel__title">Активність</h2>
          <ul className="profile-panel__list profile-panel__list--activity">
            {user.recentActivity.map((activity, index) => (
              <li key={index}>
                <span className="profile-panel__dot" />
                {activity}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section id="favorites" className="profile-section">
        <h2 className="profile-section__title">Улюблене</h2>
        {favoriteProducts.length === 0 ? (
          <p className="profile-section__empty">
            Ще немає збережених томів. Натисніть ♡ у каталозі.
          </p>
        ) : (
          <ul className="profile-fav-list">
            {favoriteProducts.map((product) => (
              <li key={product.id}>
                <Link to={`/product/${product.id}`} className="profile-fav-item">
                  <img src={product.coverUrl} alt="" className="profile-fav-item__thumb" />
                  <span className="profile-fav-item__title">{product.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {history.length > 0 && (
        <section className="profile-section">
          <h2 className="profile-section__title">Замовлення</h2>
          <div className="stack-sm">
            {history.map((order) => (
              <OrderItem key={order.id} order={order} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
