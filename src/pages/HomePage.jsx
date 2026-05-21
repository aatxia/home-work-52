import { HeroSection } from '../components/HeroSection';
import { ProductList } from '../features/products';
import { useInView } from '../hooks/useInView';

export const HomePage = () => {
  const [catalogRef, catalogVisible] = useInView();

  return (
    <div className="page-stack">
      <HeroSection />

      <section
        id="catalog"
        ref={catalogRef}
        className={`catalog-section${catalogVisible ? ' catalog-section--visible' : ''}`}
      >
        <header className="section-head">
          <div>
            <p className="section-head__label">Issue #52</p>
            <h2 className="section-head__title">Каталог</h2>
          </div>
          <p className="section-head__hint">відкрийте новий світ</p>
        </header>
        <ProductList animate={catalogVisible} />
      </section>
    </div>
  );
};
