import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

export default function AdminProductos() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user || user?.role?.toUpperCase() !== 'ADMIN') {
            navigate('/');
            return;
        }
        fetchProductos();
    }, [user, navigate]);

    const fetchProductos = async () => {
        try {
            const response = await api.get('/api/productos');
            setProductos(response.data);
        } catch (err) {
            setError('Error al cargar productos');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('¿Estás seguro de eliminar este producto?')) return;

        try {
            await api.delete(`/api/admin/productos/${id}`);
            setProductos(productos.filter(p => p.id !== id));
        } catch (err) {
            alert('Error al eliminar producto');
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
                            👕 Gestión de Productos
                        </h1>
                        <Link to="/admin" style={{ color: '#007bff', textDecoration: 'none', fontSize: '15px' }}>
                            ← Volver al Panel
                        </Link>
                    </div>
                    <Link
                        to="/admin/productos/nuevo"
                        style={{
                            backgroundColor: '#28a745',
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
                        <i className="fas fa-plus"></i> Nuevo Producto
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
                        <i className="fas fa-spinner fa-spin" style={{ fontSize: '32px', color: '#28a745' }}></i>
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
                                    <th style={{ padding: '16px', textAlign: 'left', fontWeight: '700', color: '#000', fontSize: '14px' }}>Imagen</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontWeight: '700', color: '#000', fontSize: '14px' }}>Nombre</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontWeight: '700', color: '#000', fontSize: '14px' }}>Temporada</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontWeight: '700', color: '#000', fontSize: '14px' }}>Precio</th>
                                    <th style={{ padding: '16px', textAlign: 'center', fontWeight: '700', color: '#000', fontSize: '14px' }}>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {productos.map(producto => (
                                    <tr key={producto.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                                        <td style={{ padding: '16px', fontSize: '14px', color: '#666' }}>#{producto.id}</td>
                                        <td style={{ padding: '16px' }}>
                                            <img
                                                src={`/imagenes/${producto.imagen}`}
                                                alt={producto.nombre}
                                                style={{
                                                    width: '60px',
                                                    height: '60px',
                                                    objectFit: 'cover',
                                                    borderRadius: '8px',
                                                    border: '2px solid #f0f0f0'
                                                }}
                                            />
                                        </td>
                                        <td style={{ padding: '16px', fontSize: '15px', color: '#000', fontWeight: '600' }}>{producto.nombre}</td>
                                        <td style={{ padding: '16px', fontSize: '14px', color: '#666' }}>{producto.temporada}</td>
                                        <td style={{ padding: '16px', fontSize: '16px', color: '#28a745', fontWeight: '700' }}>S/ {producto.precio}</td>
                                        <td style={{ padding: '16px', textAlign: 'center' }}>
                                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                                <Link
                                                    to={`/admin/productos/editar/${producto.id}`}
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
                                                    onClick={() => handleDelete(producto.id)}
                                                    style={{
                                                        backgroundColor: '#dc3545',
                                                        color: '#ffffff',
                                                        padding: '6px 16px',
                                                        borderRadius: '6px',
                                                        border: 'none',
                                                        fontSize: '14px',
                                                        fontWeight: '600',
                                                        cursor: 'pointer'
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

                        {productos.length === 0 && !loading && (
                            <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                                No hay productos registrados
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
