import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import Loading from '../Pages/Loading';
import { Navigate } from 'react-router';

const AdminRoute = ({ children }) => {
    const { user, isAdmin, loading } = use(AuthContext);

    if (loading) {
        return <Loading></Loading>
    }
    if (!user) {
        return <Navigate to={'/login'} />;
    }
    if (!isAdmin) {
        return <Navigate to="/" />;
    }

    return children;
};

export default AdminRoute;