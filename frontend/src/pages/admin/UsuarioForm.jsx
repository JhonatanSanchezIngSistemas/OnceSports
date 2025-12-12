import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

export default function UsuarioForm() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        password: '',
        dni: '',
        rol: 'USER'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user || user?.role?.toUpperCase() !== 'ADMIN') {
            navigate('/');
            return;
        }
        if (isEdit) {
            fetchUsuario();
        }
    }, [user, navigate, isEdit]);

    const fetchUsuario = async () => {
        try {
            const response = await api.get(`/api/admin/usuarios/${id}`);
            const { password, ...userData } = response.data;
            setFormData({ ...userData, password: '' });
        } catch (err) {
            setError('Error al cargar usuario');
            console.error(err);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const dataToSend = { ...formData };
            if (isEdit && !dataToSend.password) {
                delete dataToSend.password;
            }

            if (isEdit) {
                await api.put(`/api/admin/usuarios/${id}`, dataToSend);
            } else {
                await api.post('/api/admin/usuarios', dataToSend);
            }
            navigate('/admin/usuarios');
        } catch (err) {
            setError(err.response?.data || 'Error al guardar usuario');
        } finally {
            setLoading(false);
        }
    };

    if (!user || user?.role?.toUpperCase() !== 'ADMIN') return null;

    return (
        <div style={{
            backgroundColor: '#f8f9fa',
            minHeight: '100vh',
            padding: '80px 20px 40px',
            marginTop: '59px'
        }}>
            <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <div style={{ marginBottom: '30px' }}>
                    <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#000', marginBottom: '8px' }}>
                        {isEdit ? '✏️ Editar Usuario' : '➕ Nuevo Usuario'}
                    </h1>
                    <Link to="/admin/usuarios" style={{ color: '#007bff', textDecoration: 'none', fontSize: '15px' }}>
                        ← Volver a Usuarios
                    </Link>
                </div>

                {error && (
                    <div style={{
                        backgroundColor: '#fee',
                        color: '#c00',
                        padding: '12px 20px',
                        borderRadius: '8px',
                        marginBottom: '20px',
                        border: '1px solid #fcc'
                    }}>
                        {typeof error === 'string' ? error : JSON.stringify(error)}
                    </div>
                )}

                <div style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    padding: '30px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                }}>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333', fontSize: '15px' }}>
                                Nombre Completo *
                            </label>
                            <input
                                type="text"
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    border: '1px solid #ddd',
                                    borderRadius: '8px',
                                    fontSize: '15px'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333', fontSize: '15px' }}>
                                Email *
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    border: '1px solid #ddd',
                                    borderRadius: '8px',
                                    fontSize: '15px'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333', fontSize: '15px' }}>
                                DNI *
                            </label>
                            <input
                                type="text"
                                name="dni"
                                value={formData.dni}
                                onChange={handleChange}
                                required
                                maxLength="8"
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    border: '1px solid #ddd',
                                    borderRadius: '8px',
                                    fontSize: '15px'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333', fontSize: '15px' }}>
                                Contraseña {isEdit && '(dejar en blanco para no cambiar)'}
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required={!isEdit}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    border: '1px solid #ddd',
                                    borderRadius: '8px',
                                    fontSize: '15px'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333', fontSize: '15px' }}>
                                Rol *
                            </label>
                            <select
                                name="rol"
                                value={formData.rol}
                                onChange={handleChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    border: '1px solid #ddd',
                                    borderRadius: '8px',
                                    fontSize: '15px',
                                    backgroundColor: '#fff'
                                }}
                            >
                                <option value="USER">Usuario</option>
                                <option value="ADMIN">Administrador</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                backgroundColor: loading ? '#ccc' : '#007bff',
                                color: '#ffffff',
                                padding: '14px',
                                borderRadius: '8px',
                                border: 'none',
                                fontSize: '16px',
                                fontWeight: '700',
                                cursor: loading ? 'not-allowed' : 'pointer'
                            }}
                        >
                            {loading ? 'Guardando...' : (isEdit ? 'Actualizar Usuario' : 'Crear Usuario')}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
