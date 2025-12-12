import { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('jwt_token');
        const storedUser = localStorage.getItem('user_data');

        if (token && storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            console.log('Attempting login with:', { email, password: '***' });
            const response = await api.post('/auth/login', { email, password });
            console.log('Login response:', response.data);
            const { jwt, username, role } = response.data;

            localStorage.setItem('jwt_token', jwt);
            const userData = { username, role };
            localStorage.setItem('user_data', JSON.stringify(userData));

            setUser(userData);
            return { success: true };
        } catch (error) {
            console.error('Login error:', error.response?.data || error.message);
            return {
                success: false,
                message: error.response?.data?.message || error.response?.data || 'Error al iniciar sesión'
            };
        }
    };

    const register = async (usuario) => {
        try {
            await api.post('/auth/register', usuario);
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data || 'Error al registrarse'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('user_data');
        setUser(null);
        api.post('/logout'); // Opcional, para limpiar cookie si se usa
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
