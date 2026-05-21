import { useLocation } from 'react-router-dom';

export const PagePanel = ({ children }) => {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="manga-panel-enter">
      {children}
    </div>
  );
};
