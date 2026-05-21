import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';
import { PagePanel } from '../components/PagePanel';

export const MainLayout = () => (
  <div className="ink-layout">
    <Header />

    <main className="ink-main">
      <PagePanel>
        <Outlet />
      </PagePanel>
    </main>

    <footer className="ink-footer">
      <div className="ink-footer__stripe" />
      <div className="ink-footer__inner">
        <p className="ink-footer__brand">InkRealm</p>
        <p>&copy; {new Date().getFullYear()} — Indie manga & digital art</p>
      </div>
    </footer>
  </div>
);
