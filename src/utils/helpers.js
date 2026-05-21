export const formatPrice = (value) => `$${Number(value).toFixed(2)}`;

export const getCartItemsCount = (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0);
