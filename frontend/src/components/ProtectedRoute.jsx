import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, role }) {
    const { user, loading } = useAuth();

    if (loading) return <div>Cargando...</div>;

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (role && user?.role?.toUpperCase() !== role?.toUpperCase()) {
        return <Navigate to="/" />;
    }

    return children;
}
