import { mockProducts } from '../../../utils/mockData';

export const productsApi = {
  async fetchAll() {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return mockProducts;
  },

  async fetchById(id) {
    const products = await this.fetchAll();
    const product = products.find((item) => item.id === id);
    if (!product) {
      throw new Error('Товар не знайдено');
    }
    return product;
  },
};
