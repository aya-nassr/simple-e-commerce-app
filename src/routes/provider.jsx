import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import { BlankLayout } from "../shared/layout/blank-layout";
import { homeRoutes } from '../features/home/routes'
import { productsRoutes } from '../features/products/routes'
import { authRoutes } from '../features/auth/routes'
import { AppContainer } from "../shared/layout/app-container";
import { lazy } from "react";

const NotFoundPage = lazy(() => import('../shared/pages/not-found-page'))

/**
 * Ex: my-app.com
 * list of producst: my-app.com/products
 * list of sub producst: my-app.com/user-products
 * list of sub producst: my-app.com/products/users
 * one of producst (Details): my-app.com/products/:id
 * 
 * Wrong: 
 * * list of sub producst: my-app.com/getProducts
 * * list of sub producst: my-app.com/user_Products
 * * one of producst (Details): my-app.com/products?id=1
 */

const routes = [
    {
        path: '/',
        element: <Outlet />,
        children: [
            ...homeRoutes,
            ...productsRoutes,
            ...authRoutes,
            {
                path: '*',
                element: (
                    <BlankLayout>
                        <NotFoundPage />
                    </BlankLayout>
                ),
            }
        ]
    }
]

const router = createBrowserRouter(routes);

export function AppRouterProvider() {
    return (
        <AppContainer>
            <RouterProvider router={router} />
        </AppContainer>
    )
}