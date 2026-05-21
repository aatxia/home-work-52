import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';
import { APP_NAME } from '../utils/constants';
import { getCartItemsCount } from '../utils/helpers';

export const Header = () => {
  const cartItems = useAppSelector((state) => state.cart.items);
  const cartBump = useAppSelector((state) => state.cart.cartBump);
  const totalItems = getCartItemsCount(cartItems);
  const [wiggle, setWiggle] = useState(false);

  useEffect(() => {
    if (cartBump === 0) return;
    setWiggle(true);
    const timer = setTimeout(() => setWiggle(false), 600);
    return () => clearTimeout(timer);
  }, [cartBump]);

  const badgeClass = [
    'ink-nav__cart-badge',
    totalItems > 0 ? 'ink-nav__cart-badge--bounce' : '',
    wiggle ? 'ink-nav__cart-badge--wiggle' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className="ink-header">
      <div className="ink-header__inner">
        <Link to="/" className="ink-header__logo">
          {APP_NAME}
        </Link>

        <nav className="ink-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `ink-nav__link${isActive ? ' ink-nav__link--active' : ''}`
            }
          >
            Каталог
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `ink-nav__link${isActive ? ' ink-nav__link--active' : ''}`
            }
          >
            Профіль
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `ink-nav__link ink-nav__cart${isActive ? ' ink-nav__link--active' : ''}`
            }
          >
            <span className="hidden sm:inline">Кошик</span>
            <span className={badgeClass}>{totalItems}</span>
          </NavLink>
        </nav>
      </div>
      <div className="ink-header__stripe" />
    </header>
  );
};
