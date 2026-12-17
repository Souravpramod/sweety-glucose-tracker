import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Home from '../../pages/Home';

function HomeRoute() {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return <p>Checking your session...</p>;
    }

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Home />;
}

export default HomeRoute;