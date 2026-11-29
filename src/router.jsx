import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout";
import AuthLayout from "./Layouts/AuthLayout";
import Home from "./pages/Home/Home.jsx";
import Login from "./pages/Login/Login.jsx";
import Register from "./pages/Register/Register.jsx";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword.jsx";
import OTPVerification from "./pages/OTPVerification/OTPVerification.jsx";
import ResetPassword from "./pages/ResetPassword/ResetPassword.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Products from './components/Products/Products';
import Categories from './components/Categories/Categories';
import ProtectedRouter from "./ProtectedRouter.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import Checkout from "./pages/Checkout/Checkout.jsx";
import Confirmation from './pages/Confirmation/Confirmation';
import ProfileLayout from './pages/Profile/ProfileLayout';

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                path: "products/:id",
                element: <ProductDetails />
            },
            {
                path: 'shop',
                element: <Products title='Explore All Products' showSearch />
            },
            {
                path: 'categories',
                element: <Categories />
            },
            {
                element: <ProtectedRouter />,
                children: [
                    {
                        path: 'cart',
                        element: <Cart />
                    },
                    {
                        index: true,
                        element: <Home />
                    },
                    {
                        path: "home",
                        element: <Home />
                    },
                    {
                        path: "checkout",
                        element: <Checkout />
                    },
                    {
                        path: 'confirmation',
                        element: <Confirmation />
                    },
                ]
            }
        ]
    },
    {
        element: <AuthLayout />,
        children: [
            {
                path: "login",
                element: <Login />
            },
            {
                path: "register",
                element: <Register />
            },
            {
                path: "forgot-password",
                element: <ForgotPassword />
            },
            {
                path: "verify-otp",
                element: <OTPVerification />
            },
            {
                path: "reset-password",
                element: <ResetPassword />
            },
            {
                path: 'profile',
                element: <ProfileLayout />,
                children: [
                    {
                        index: true,
                        element: <div>Personal Information</div>
                    },
                    {
                        path: 'orders',
                        element: <div>My Orders</div>
                    },
                    {
                        path: 'change-email',
                        element: <div>Change Email</div>
                    },
                    {
                        path: 'change-password',
                        element: <div>Change Password</div>
                    }
                ]
            },
        ]
    }
]);

export { router };