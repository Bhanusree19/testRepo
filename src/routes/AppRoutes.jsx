import React from 'react';
import Login from '../pages/Login.jsx';

export const routes = { login: '/login' };

export default function AppRoutes() {
  if (window.location.pathname === '/') {
    window.history.replaceState(null, '', routes.login + window.location.search + window.location.hash);
  }
  if (window.location.pathname === routes.login) return <Login />;
  return <main className="not-found"><h1>Page not found</h1><a href={routes.login}>Back to login</a></main>;
}
