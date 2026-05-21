import { createSlice } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '../../../utils/constants';
import { loadFromStorage, saveToStorage } from '../../../services/storage/localStorage';

const saved = loadFromStorage(STORAGE_KEYS.favorites, []);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: saved,
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const productId = action.payload;
      const index = state.items.indexOf(productId);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(productId);
      }
      saveToStorage(STORAGE_KEYS.favorites, state.items);
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
