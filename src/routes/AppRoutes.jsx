import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { ProductPage } from '../pages/ProductPage';
import { ProfilePage } from '../pages/ProfilePage';

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path="cart" element={<CartPage />} />
      <Route path="product/:id" element={<ProductPage />} />
      <Route path="profile" element={<ProfilePage />} />
      <Route
        path="*"
        element={
          <div className="ink-panel not-found-page">
            <h1 className="not-found-page__title">404</h1>
            <p className="not-found-page__text">Сторінку не знайдено</p>
          </div>
        }
      />
    </Route>
  </Routes>
);
