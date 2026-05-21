import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { loginUser } from '../model/authSlice';
import { Button } from '../../../components/Button';

export const AuthForm = () => {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((state) => state.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2 className="auth-form__title">Вхід</h2>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="email@inkrealm.com"
        className="auth-form__input"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Пароль"
        className="auth-form__input"
        required
      />
      {error && <p className="auth-form__error">{error}</p>}
      <Button type="submit" block disabled={status === 'loading'}>
        {status === 'loading' ? 'Вхід...' : 'Увійти'}
      </Button>
    </form>
  );
};
