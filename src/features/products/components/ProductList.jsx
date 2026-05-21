import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { fetchProducts } from '../model/productsSlice';
import { ProductCard } from './ProductCard';

const LOADER_PLACEHOLDERS = [0, 1, 2, 3];

export const ProductList = ({ animate = false }) => {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return (
      <div className="catalog-loader-wrap" aria-busy="true" aria-label="Завантаження каталогу">
        <div className="catalog-grid catalog-loader">
          {LOADER_PLACEHOLDERS.map((i) => (
            <div key={i} className="catalog-loader__card" style={{ '--card-i': i }} />
          ))}
        </div>
        <p className="catalog-loader__label">Завантаження каталогу...</p>
      </div>
    );
  }

  if (status === 'failed') {
    return <div className="ink-panel panel-error">{error}</div>;
  }

  const gridClass = `catalog-grid${animate ? ' catalog-grid--animate' : ''}`;

  return (
    <div className="catalog-grid-wrap">
      {animate && <div className="catalog-sweep" aria-hidden="true" />}
      <div className={gridClass}>
        {items.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} animate={animate} />
        ))}
      </div>
    </div>
  );
};
