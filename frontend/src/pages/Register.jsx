import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        password: '',
        confirmPassword: '',
        dni: '',
        rol: 'user'
    });
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Las contraseñas no coinciden');
            return;
        }

        const { confirmPassword, ...registerData } = formData;

        try {
            const response = await api.post('/auth/register', registerData);
            if (response.status === 200) {
                navigate('/login');
            }
        } catch (err) {
            const errorMsg = err.response?.data || 'Error en el registro. Verifique sus datos.';
            setError(typeof errorMsg === 'string' ? errorMsg : JSON.stringify(errorMsg));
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
                    style={{ background: 'linear-gradient(91deg, #000000 0%, #F16623 100%)' }}>

                    <Link to="/" className="rounded-full w-20 h-20 overflow-hidden bg-black flex items-center justify-center mb-6" aria-label="Ir al inicio">
                        <img src="/imagenes/logo.jpg" alt="Logo 11 Sports" className="w-full h-full object-contain" />
                    </Link>

                    <h2 className="text-white font-semibold text-lg mb-8" style={{ fontFamily: 'Roboto Condensed, sans-serif', letterSpacing: '0.02em' }}>
                        Crear Cuenta
                    </h2>

                    <form onSubmit={handleSubmit} className="w-full" noValidate>
                        {/* Nombre */}
                        <div className="mb-6">
                            <div className="relative flex items-center">
                                <span className="absolute left-0 pl-1.5 text-white text-sm">
                                    <i className="fas fa-user"></i>
                                </span>
                                <input
                                    type="text"
                                    name="nombre"
                                    placeholder="Nombre"
                                    value={formData.nombre}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-white text-white placeholder-white pl-7 py-2 text-sm focus:outline-none focus:border-white"
                                    required
                                    autoComplete="off"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="mb-6">
                            <div className="relative flex items-center">
                                <span className="absolute left-0 pl-1.5 text-white text-sm">
                                    <i className="fas fa-envelope"></i>
                                </span>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Correo"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-white text-white placeholder-white pl-7 py-2 text-sm focus:outline-none focus:border-white"
                                    required
                                    autoComplete="email"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="relative mb-6">
                            <span className="absolute left-0 top-1/2 transform -translate-y-1/2 text-white text-sm pl-1.5">
                                <i className="fas fa-lock"></i>
                            </span>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Contraseña"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full bg-transparent border-b border-white text-white placeholder-white pl-7 py-2 text-sm focus:outline-none focus:border-white pr-10"
                                required
                                autoComplete="new-password"
                            />
                            <span
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer text-white"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </span>
                        </div>

                        {/* Confirm Password */}
                        <div className="relative mb-6">
                            <span className="absolute left-0 top-1/2 transform -translate-y-1/2 text-white text-sm pl-1.5">
                                <i className="fas fa-lock"></i>
                            </span>
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirmar Contraseña"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full bg-transparent border-b border-white text-white placeholder-white pl-7 py-2 text-sm focus:outline-none focus:border-white pr-10"
                                required
                                autoComplete="new-password"
                            />
                            <span
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer text-white"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </span>
                        </div>

                        {/* DNI */}
                        <div className="mb-6">
                            <div className="relative flex items-center">
                                <span className="absolute left-0 pl-1.5 text-white text-sm">
                                    <i className="fas fa-id-card"></i>
                                </span>
                                <input
                                    type="text"
                                    name="dni"
                                    placeholder="DNI"
                                    value={formData.dni}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-white text-white placeholder-white pl-7 py-2 text-sm focus:outline-none focus:border-white"
                                    required
                                    autoComplete="off"
                                    maxLength={8}
                                />
                            </div>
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
                                Registrarse
                            </button>
                        </div>

                        <div className="flex justify-center mt-4 gap-4">
                            <Link to="/login" className="text-white underline text-sm hover:text-orange-300 transition" style={{ cursor: 'pointer' }}>
                                ¿Ya tienes cuenta? Inicia sesión
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
