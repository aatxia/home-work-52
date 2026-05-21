import { createSlice } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '../../../utils/constants';
import { loadFromStorage, saveToStorage } from '../../../services/storage/localStorage';

const savedCart = loadFromStorage(STORAGE_KEYS.cart, { items: [], totalPrice: 0 });

const recalcTotal = (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

const persistCart = (state) => {
  saveToStorage(STORAGE_KEYS.cart, {
    items: state.items,
    totalPrice: state.totalPrice,
  });
};

const initialState = {
  items: savedCart.items,
  totalPrice: savedCart.totalPrice,
  cartBump: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        if (product.isDigital) return;
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
      state.totalPrice = recalcTotal(state.items);
      state.cartBump += 1;
      persistCart(state);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      state.totalPrice = recalcTotal(state.items);
      persistCart(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      persistCart(state);
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
