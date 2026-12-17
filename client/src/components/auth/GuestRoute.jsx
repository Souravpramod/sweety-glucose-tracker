import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
export function GuestRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <p>Checking your session...</p>;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export default GuestRoute;