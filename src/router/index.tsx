import { createHashRouter, Navigate } from 'react-router-dom';
import { lazy } from 'react';
import { lazyLoad } from './LazyLoad';
import NotFound from '../views/NotFound';
import Login from '../views/login';
import Layout from '../layout';
import Dashboard from '../views/dashboard';

const router = createHashRouter([
    {
        element: <Layout />,
        children: [
            {
                path: '/welcome',
                element: lazyLoad(lazy(() => import('../views/welcome'))),
            },
            {
                path: '/dashboard',
                element: <Dashboard />,
            },
            {
                path: '/yuanzi',
                element: lazyLoad(lazy(() => import('../views/reactPerformance/yuanzi'))),
            },
            {
                path: '/Memo',
                element: lazyLoad(lazy(() => import('../views/reactPerformance/Memo'))),
            }
        ],
    },
    { path: '/', element: <Navigate to="/welcome" /> },
    { path: '/login', element: <Login /> },
    { path: '*', element: <NotFound /> },
]);

export default router;
