import { formatPrice } from '../../../utils/helpers';

export const OrderItem = ({ order }) => (
  <div className="order-item">
    <p className="order-item__id">#{order.id}</p>
    <p className="order-item__date">{new Date(order.createdAt).toLocaleString('uk-UA')}</p>
    <p className="order-item__sum">
      {order.items.length} поз. — {formatPrice(order.total)}
    </p>
  </div>
);
