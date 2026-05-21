import { Link } from 'react-router-dom';
import { mockProducts } from '../utils/mockData';

const heroCover = mockProducts[0]?.coverUrl;

export const HeroSection = () => (
  <section className="ink-hero">
    <div className="ink-hero__grid">
      <div className="ink-hero__copy">
        <p className="ink-hero__eyebrow">Indie Manga · Digital Art · Limited Prints</p>
        <h1 className="ink-hero__title">
          Read.
          <br />
          <span className="ink-hero__title-accent">Collect.</span>
          <br />
          Bleed Ink.
        </h1>
        <p className="ink-hero__desc">
          InkRealm — незалежна платформа для манги, графічних романів та цифрових арт-принтів.
        </p>
        <div className="ink-hero__actions">
          <a href="#catalog" className="comic-press-primary">
            Відкрити каталог
          </a>
          <Link to="/profile" className="comic-press-secondary">
            Мій профіль
          </Link>
        </div>
      </div>

      <div className="ink-hero__art">
        <span className="ink-hero__badge badge-tremble">Ultra Rare Drop</span>
        <div className="ink-hero__frame">
          <img
            src={heroCover}
            alt="Обкладинка манги InkRealm"
            onError={(e) => {
              e.currentTarget.src =
                'https://placehold.co/600x800/FDFBF7/000000/png?text=INKREALM';
            }}
          />
          <p className="ink-hero__caption">Vol. 01 — InkRealm of Shadows</p>
        </div>
      </div>
    </div>
  </section>
);
