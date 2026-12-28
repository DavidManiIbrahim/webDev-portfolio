import { createContext, useContext } from 'react';

export type Router = { path: string; navigate: (to: string) => void };

export const RouterContext = createContext<Router>({ path: '/', navigate: () => {} });
export const useRouter = () => useContext(RouterContext);
export const currentPath = () => window.location.pathname.replace(/\/+$/, '') || '/';
