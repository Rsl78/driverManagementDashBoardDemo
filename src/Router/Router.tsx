import {createBrowserRouter} from "react-router-dom";

// Dashboard
import Layout from "../layout/Layout";
import Home from "../Page/Home/Home";

// Auth
import NotFound from "../Auth/NotFound";
import Login from "../Auth/Login";
import Error from "../Auth/Error";
import Register from "../Auth/Register";
import NewPassword from "../Auth/NewPassword";
import LockScreen from "../Auth/LockScreen";
import Verification from "../Auth/Verification";
// import ContactUs from "../Page/ContactUs/ContactUs";
import Drivers from "../Page/Drivers/Drivers";
import Vehicles from "../Page/Vechicles/Vechicles";
import Trips from "../Page/Trips/Trips";
// import Payments from "../Page/Payments/Payments";
import Income from "../Page/Income/Income";
import Expense from "../Page/Expense/Expense";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        errorElement: <NotFound />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'drivers',
                element: <Drivers/>
            },
            {
                path: 'vehicles',
                element: <Vehicles/>
            },
            {
                path: 'trips',
                element: <Trips/>
            },
            {
                path: 'income',
                element: <Income/>
            },
            {
                path: "expense",
                element: <Expense/>
            }

        ],
    },
    {
        path: "/auth",
        children: [
            {
                path: "login",
                element: <Login />,
            },
            {
                path: "register",
                element: <Register />,
            },
            {
                path: "new-password",
                element: <NewPassword />,
            },
            {
                path: "error",
                element: <Error />,
            },
            {
                path: "lock-screen",
                element: <LockScreen />,
            },
            {
                path: "verification",
                element: <Verification />,
            },
        ],
    },
]);
