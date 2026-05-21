import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { clearCart } from '../features/cart/model/cartSlice';
import { CartItem } from '../features/cart/components/CartItem';
import { createOrder } from '../features/orders/model/ordersSlice';
import { formatPrice } from '../utils/helpers';
import { Button } from '../components/Button';

export const CartPage = () => {
  const { items, totalPrice } = useAppSelector((state) => state.cart);
  const { status: orderStatus } = useAppSelector((state) => state.orders);
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) {
      alert(
        'треба зареєструватися'
      );
      navigate('/profile');
      return;
    }

    const result = await dispatch(createOrder({ items, total: totalPrice }));
    if (createOrder.fulfilled.match(result)) {
      alert(`Замовлення ${result.payload.orderId} успішно оформлено!`);
      dispatch(clearCart());
    }
  };

  if (items.length === 0) {
    return (
      <div className="page-wrap page-center">
        <div className="ink-panel empty-state">
          <h1 className="cart-page__title">Кошик порожній</h1>
          <p className="profile-section__empty empty-state__text">
            Додайте томи з каталогу.
          </p>
          <Link to="/" className="comic-press-primary link-btn">
            До каталогу
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <header className="cart-page__head">
        <p className="cart-page__label">Checkout Panel</p>
        <h1 className="cart-page__title">Оформлення</h1>
        {!user && (
          <p className="cart-page__alert">Увійдіть у профіль, щоб оплатити замовлення</p>
        )}
      </header>

      <div className="cart-list">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="cart-checkout">
        <div>
          <p className="cart-checkout__label">Загальна сума</p>
          <p className="cart-checkout__total">{formatPrice(totalPrice)}</p>
        </div>
        <Button size="lg" onClick={handleCheckout} disabled={orderStatus === 'loading'}>
          {orderStatus === 'loading' ? 'Обробка...' : 'Оплатити'}
        </Button>
      </div>
    </div>
  );
};
