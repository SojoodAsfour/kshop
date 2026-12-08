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
import Shop from './pages/Shop/Shop.jsx';
import Categories from './components/Categories/Categories';
import ProtectedRouter from "./ProtectedRouter.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import Checkout from "./pages/Checkout/Checkout.jsx";
import Confirmation from './pages/Confirmation/Confirmation';
import ProfileLayout from './pages/Profile/ProfileLayout';
import PersonalInformation from './pages/Profile/PersonalInformation';
import MyOrders from './pages/Profile/MyOrders';
import ChangeEmail from './pages/Profile/ChangeEmail';
import ChangePassword from './pages/Profile/ChangePassword';
import Contact from './pages/Contact/Contact.jsx';
import About from './pages/About/About.jsx';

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
                element: <Shop />
            },
            {
                path: 'categories',
                element: <Categories />
            },
            {
                path: 'contact',
                element: <Contact />
            },
            {
                path: 'about',
                element: <About />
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
                    {
                        path: 'profile',
                        element: <ProfileLayout />,
                        children: [
                            {
                                index: true,
                                element: <PersonalInformation />
                            },
                            {
                                path: 'orders',
                                element: <MyOrders />
                            },
                            {
                                path: 'change-email',
                                element: <ChangeEmail />
                            },
                            {
                                path: 'change-password',
                                element: <ChangePassword />
                            }
                        ]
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
            }
        ]
    }
]);

export { router };