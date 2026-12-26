import { redirect } from 'react-router';
import Login from '../pages/Login.jsx';

export function clientLoader() {
  try {
    const saved = localStorage.getItem('pmis_user') ?? sessionStorage.getItem('pmis_user');
    const user = saved ? JSON.parse(saved) : null;
    if (user?.username) throw redirect('/');
  } catch (error) {
    if (error instanceof Response) throw error;
  }
  return null;
}

export default function LoginRoute() {
  function handleLogin(user, remember) {
    const storage = remember ? localStorage : sessionStorage;
    const otherStorage = remember ? sessionStorage : localStorage;

    storage.setItem('pmis_user', JSON.stringify(user));
    otherStorage.removeItem('pmis_user');
  }

  return <Login onLogin={handleLogin} />;
}