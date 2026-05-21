import { useAppDispatch } from '../../../app/hooks';
import { removeFromCart } from '../model/cartSlice';
import { formatPrice } from '../../../utils/helpers';
import { Button } from '../../../components/Button';

export const CartItem = ({ item }) => {
  const dispatch = useAppDispatch();

  return (
    <article className="cart-item">
      <img src={item.coverUrl} alt={item.title} className="cart-item__thumb" />
      <div className="cart-item__info">
        <h3 className="cart-item__title">{item.title}</h3>
        <p className="cart-item__qty">Кількість: {item.quantity}</p>
      </div>
      <div className="cart-item__actions">
        <span className="cart-item__price">{formatPrice(item.price * item.quantity)}</span>
        <Button variant="danger" size="sm" onClick={() => dispatch(removeFromCart(item.id))}>
          Видалити
        </Button>
      </div>
    </article>
  );
};
