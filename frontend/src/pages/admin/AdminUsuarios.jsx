import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

export default function AdminUsuarios() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user || user?.role?.toUpperCase() !== 'ADMIN') {
            navigate('/');
            return;
        }
        fetchUsuarios();
    }, [user, navigate]);

    const fetchUsuarios = async () => {
        try {
            const response = await api.get('/api/admin/usuarios');
            setUsuarios(response.data);
        } catch (err) {
            setError('Error al cargar usuarios');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('¿Estás seguro de eliminar este usuario?')) return;

        try {
            await api.delete(`/api/admin/usuarios/${id}`);
            setUsuarios(usuarios.filter(u => u.id !== id));
        } catch (err) {
            alert('Error al eliminar usuario');
            console.error(err);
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
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#000', marginBottom: '8px' }}>
                            👥 Gestión de Usuarios
                        </h1>
                        <Link to="/admin" style={{ color: '#007bff', textDecoration: 'none', fontSize: '15px' }}>
                            ← Volver al Panel
                        </Link>
                    </div>
                    <Link
                        to="/admin/usuarios/nuevo"
                        style={{
                            backgroundColor: '#007bff',
                            color: '#ffffff',
                            padding: '12px 24px',
                            borderRadius: '8px',
                            textDecoration: 'none',
                            fontSize: '15px',
                            fontWeight: '600',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        <i className="fas fa-plus"></i> Nuevo Usuario
                    </Link>
                </div>

                {error && (
                    <div style={{
                        backgroundColor: '#fee',
                        color: '#c00',
                        padding: '12px 20px',
                        borderRadius: '8px',
                        marginBottom: '20px'
                    }}>
                        {error}
                    </div>
                )}

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '40px' }}>
                        <i className="fas fa-spinner fa-spin" style={{ fontSize: '32px', color: '#007bff' }}></i>
                    </div>
                ) : (
                    <div style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '12px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                        overflow: 'hidden'
                    }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                    <th style={{ padding: '16px', textAlign: 'left', fontWeight: '700', color: '#000', fontSize: '14px' }}>ID</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontWeight: '700', color: '#000', fontSize: '14px' }}>Nombre</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontWeight: '700', color: '#000', fontSize: '14px' }}>Email</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontWeight: '700', color: '#000', fontSize: '14px' }}>DNI</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontWeight: '700', color: '#000', fontSize: '14px' }}>Rol</th>
                                    <th style={{ padding: '16px', textAlign: 'center', fontWeight: '700', color: '#000', fontSize: '14px' }}>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {usuarios.map(usuario => (
                                    <tr key={usuario.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                                        <td style={{ padding: '16px', fontSize: '14px', color: '#666' }}>#{usuario.id}</td>
                                        <td style={{ padding: '16px', fontSize: '15px', color: '#000', fontWeight: '600' }}>{usuario.nombre}</td>
                                        <td style={{ padding: '16px', fontSize: '14px', color: '#666' }}>{usuario.email}</td>
                                        <td style={{ padding: '16px', fontSize: '14px', color: '#666' }}>{usuario.dni}</td>
                                        <td style={{ padding: '16px' }}>
                                            <span style={{
                                                padding: '4px 12px',
                                                borderRadius: '6px',
                                                fontSize: '13px',
                                                fontWeight: '600',
                                                backgroundColor: usuario.rol === 'ADMIN' ? '#ffc107' : '#e7f3ff',
                                                color: usuario.rol === 'ADMIN' ? '#000' : '#004085'
                                            }}>
                                                {usuario.rol}
                                            </span>
                                        </td>
                                        <td style={{ padding: '16px', textAlign: 'center' }}>
                                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                                <Link
                                                    to={`/admin/usuarios/editar/${usuario.id}`}
                                                    style={{
                                                        backgroundColor: '#ffc107',
                                                        color: '#000',
                                                        padding: '6px 16px',
                                                        borderRadius: '6px',
                                                        textDecoration: 'none',
                                                        fontSize: '14px',
                                                        fontWeight: '600'
                                                    }}
                                                >
                                                    <i className="fas fa-edit"></i> Editar
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(usuario.id)}
                                                    disabled={usuario.id === user.id}
                                                    style={{
                                                        backgroundColor: usuario.id === user.id ? '#ccc' : '#dc3545',
                                                        color: '#ffffff',
                                                        padding: '6px 16px',
                                                        borderRadius: '6px',
                                                        border: 'none',
                                                        fontSize: '14px',
                                                        fontWeight: '600',
                                                        cursor: usuario.id === user.id ? 'not-allowed' : 'pointer'
                                                    }}
                                                >
                                                    <i className="fas fa-trash"></i> Eliminar
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {usuarios.length === 0 && !loading && (
                            <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                                No hay usuarios registrados
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
