import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../custom.css'; // Ensure we have access to base styles if needed

export default function Login() {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const result = await login(credentials.username, credentials.password);
        if (result.success) {
            navigate('/');
        } else {
            setError(result.message || 'Credenciales inválidas. Por favor, inténtalo de nuevo.');
        }
    };

    return (
        <>
            {/* Fixed Background Layer */}
            <div
                className="fixed inset-0 z-0"
                style={{
                    backgroundImage: "url('/imagenes/background-futbol.jpg')",
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />
            {/* Content Layer */}
            <div className="min-h-screen flex items-center justify-center relative z-10">
                <div className="w-full max-w-sm rounded-lg p-8 flex flex-col items-center"
                    style={{ background: 'linear-gradient(99deg, #000000 0%, #F16623 100%)' }}>

                    <Link to="/" className="rounded-full w-20 h-20 overflow-hidden bg-black flex items-center justify-center mb-6" aria-label="Ir al inicio">
                        <img src="/imagenes/logo.jpg" alt="Logo 11 Sports" className="w-full h-full object-contain" />
                    </Link>

                    <h2 className="text-white font-semibold text-lg mb-8" style={{ fontFamily: 'Roboto Condensed, sans-serif', letterSpacing: '0.02em' }}>
                        Iniciar Sesión
                    </h2>

                    <form onSubmit={handleSubmit} className="w-full" noValidate>
                        {/* Email Input */}
                        <div className="relative mb-6">
                            <span className="absolute left-0 top-1/2 transform -translate-y-1/2 text-white text-sm pl-1.5">
                                <i className="fas fa-envelope"></i>
                            </span>
                            <input
                                type="email"
                                name="username"
                                placeholder="Correo"
                                value={credentials.username}
                                onChange={handleChange}
                                className="w-full bg-transparent border-b border-white text-white placeholder-white pl-7 py-2 text-sm focus:outline-none focus:border-white"
                                required
                                autoComplete="username"
                            />
                        </div>

                        {/* Password Input */}
                        <div className="relative mb-6">
                            <span className="absolute left-0 top-1/2 transform -translate-y-1/2 text-white text-sm pl-1.5">
                                <i className="fas fa-lock"></i>
                            </span>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Contraseña"
                                value={credentials.password}
                                onChange={handleChange}
                                className="w-full bg-transparent border-b border-white text-white placeholder-white pl-7 py-2 text-sm focus:outline-none focus:border-white pr-10"
                                required
                                autoComplete="current-password"
                            />
                            <span
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer text-white"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </span>
                        </div>

                        {error && (
                            <div className="mb-6 text-xs text-red-300 text-center font-semibold">
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="flex justify-center">
                            <button
                                type="submit"
                                className="bg-white text-gray-700 rounded-full px-8 py-2 text-sm font-normal hover:bg-gray-200 transition"
                            >
                                Ingresar
                            </button>
                        </div>

                        <div className="flex justify-center mt-4">
                            <Link to="/register" className="text-white underline text-sm hover:text-orange-300 transition" style={{ cursor: 'pointer' }}>
                                O Regístrate
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
