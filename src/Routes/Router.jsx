import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Loading from "../Pages/Loading";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import PrivateRoute from "../Provider/PrivateRoute";
import MyBookings from "../Pages/MyBookings";
import AddVehicle from "../Pages/AddVehicle";
import MyVehicles from "../Pages/MyVehicles";
import VehicleDetails from "../Pages/VehicleDetails";
import UpdateVehicle from "../Pages/UpdateVehicle";
import AllVehicles from "../Pages/AllVehicles";
import Error404 from "../Pages/Error404";
import AdminRoute from "../Provider/AdminRoute";
import Review from "../Pages/Review";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
        hydrateFallbackElement: <Loading></Loading>,
        children: [
            {
                index: true,
                element: <Home></Home>,
                loader: () => fetch('https://travel-ease-server-phi.vercel.app/latest-vehicles').then(res => res.json()),
            },
            {
                path: '/login',
                element: <Login></Login>
            },
            {
                path: "/register",
                element: <Register></Register>
            },
            {
                path: "/my-bookings",
                element: <PrivateRoute>
                    <MyBookings></MyBookings>
                </PrivateRoute>
            },
            {
                path: "/add-vehicle",
                element: <AdminRoute>
                    <AddVehicle></AddVehicle>
                </AdminRoute>
            },
            {
                path: "/my-vehicles",
                element: <AdminRoute>
                    <MyVehicles></MyVehicles>
                </AdminRoute>
            },
            {
                path: "/review/:id",
                element: <PrivateRoute>
                    <Review />
                </PrivateRoute>
            },
            {
                path: "/vehicleDetails/:id",
                element: <PrivateRoute>
                    <VehicleDetails></VehicleDetails>
                </PrivateRoute>,
                loader: ({ params }) => fetch(`https://travel-ease-server-phi.vercel.app/vehicles/${params.id}`).then(res => res.json())
            },
            {
                path: "/update-vehicle/:id",
                element: <PrivateRoute>
                    <UpdateVehicle></UpdateVehicle>
                </PrivateRoute>
            },
            {
                path: "/vehicles",
                element: <AllVehicles></AllVehicles>
            },
            {
                path: "/*",
                element: <Error404></Error404>

            }
        ]
    },
]);
export default router;