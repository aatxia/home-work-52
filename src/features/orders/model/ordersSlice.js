import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cartApi } from '../../cart/api/cartApi';

export const createOrder = createAsyncThunk(
  'orders/createOrder',
  async (orderPayload, { rejectWithValue }) => {
    try {
      return await cartApi.checkout(orderPayload);
    } catch {
      return rejectWithValue('Не вдалося оформити замовлення');
    }
  }
);

const initialState = {
  history: [],
  status: 'idle',
  error: null,
  lastOrderId: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.lastOrderId = action.payload.orderId;
        state.history.unshift({
          id: action.payload.orderId,
          createdAt: new Date().toISOString(),
          items: action.meta.arg.items,
          total: action.meta.arg.total,
        });
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export default ordersSlice.reducer;
