import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

export default function ProductoForm() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        nombre: '',
        temporada: '',
        precio: '',
        imagen: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user || user?.role?.toUpperCase() !== 'ADMIN') {
            navigate('/');
            return;
        }
        if (isEdit) {
            fetchProducto();
        }
    }, [user, navigate, isEdit]);

    const fetchProducto = async () => {
        try {
            const response = await api.get(`/api/productos/${id}`);
            setFormData(response.data);
        } catch (err) {
            setError('Error al cargar producto');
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
            if (isEdit) {
                await api.put(`/api/admin/productos/${id}`, formData);
            } else {
                await api.post('/api/admin/productos', formData);
            }
            navigate('/admin/productos');
        } catch (err) {
            setError(err.response?.data || 'Error al guardar producto');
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
                        {isEdit ? '✏️ Editar Producto' : '➕ Nuevo Producto'}
                    </h1>
                    <Link to="/admin/productos" style={{ color: '#28a745', textDecoration: 'none', fontSize: '15px' }}>
                        ← Volver a Productos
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
                                Nombre del Producto *
                            </label>
                            <input
                                type="text"
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                required
                                placeholder="Ej: Camiseta Real Madrid Local 2024-2025"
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
                                Temporada *
                            </label>
                            <input
                                type="text"
                                name="temporada"
                                value={formData.temporada}
                                onChange={handleChange}
                                required
                                placeholder="Ej: 2024-2025"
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
                                Precio (S/) *
                            </label>
                            <input
                                type="number"
                                name="precio"
                                value={formData.precio}
                                onChange={handleChange}
                                required
                                step="0.01"
                                min="0"
                                placeholder="Ej: 150.00"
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
                                Nombre de Imagen *
                            </label>
                            <input
                                type="text"
                                name="imagen"
                                value={formData.imagen}
                                onChange={handleChange}
                                required
                                placeholder="Ej: realmadrid24-25_local.jpg"
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    border: '1px solid #ddd',
                                    borderRadius: '8px',
                                    fontSize: '15px'
                                }}
                            />
                            <small style={{ color: '#666', fontSize: '13px', marginTop: '6px', display: 'block' }}>
                                La imagen debe estar en la carpeta /public/imagenes/
                            </small>
                        </div>

                        {formData.imagen && (
                            <div style={{ marginBottom: '24px', textAlign: 'center' }}>
                                <p style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>Vista previa:</p>
                                <img
                                    src={`/imagenes/${formData.imagen}`}
                                    alt="Preview"
                                    onError={(e) => e.target.style.display = 'none'}
                                    style={{
                                        maxWidth: '200px',
                                        maxHeight: '200px',
                                        borderRadius: '8px',
                                        border: '2px solid #ddd'
                                    }}
                                />
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                backgroundColor: loading ? '#ccc' : '#28a745',
                                color: '#ffffff',
                                padding: '14px',
                                borderRadius: '8px',
                                border: 'none',
                                fontSize: '16px',
                                fontWeight: '700',
                                cursor: loading ? 'not-allowed' : 'pointer'
                            }}
                        >
                            {loading ? 'Guardando...' : (isEdit ? 'Actualizar Producto' : 'Crear Producto')}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
