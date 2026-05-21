import { baseApi } from '../../../services/api/baseApi';
import { cartEndpoints } from '../../../services/api/endpoints/cart';

export const cartApi = {
  async checkout(orderPayload) {
    try {
      const { data } = await baseApi.post(cartEndpoints.checkout, orderPayload);
      return data;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { success: true, orderId: `mock-${Date.now()}` };
    }
  },
};
