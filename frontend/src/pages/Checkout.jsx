import { useState } from 'react';
import { useCart } from '../context';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Checkout() {
    const { cart, total, checkout } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        nombre: user?.username || '',
        email: user?.email || '',
        telefono: '',
        direccion: '',
        ciudad: '',
        codigoPostal: '',
        cardNumber: '',
        expiryDate: '',
        cvv: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const result = await checkout(formData);

        if (result.success) {
            navigate('/order-success');
        } else {
            setError(result.message || 'Error al procesar el pago');
            setLoading(false);
        }
    };

    if (!user) {
        navigate('/login');
        return null;
    }

    if (cart.length === 0) {
        navigate('/');
        return null;
    }

    return (
        <div style={{
            backgroundColor: '#f8f9fa',
            minHeight: '100vh',
            padding: '80px 20px 40px',
            marginTop: '59px'
        }}>
            <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
                <h1 style={{
                    fontSize: '32px',
                    fontWeight: '800',
                    color: '#000',
                    marginBottom: '30px',
                    textAlign: 'center'
                }}>
                    🔒 Finalizar Compra
                </h1>

                {error && (
                    <div style={{
                        backgroundColor: '#fee',
                        color: '#c00',
                        padding: '12px 20px',
                        borderRadius: '8px',
                        marginBottom: '20px',
                        border: '1px solid #fcc'
                    }}>
                        {error}
                    </div>
                )}

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 400px',
                    gap: '30px'
                }}>
                    {/* Formulario de datos */}
                    <div style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '12px',
                        padding: '30px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                    }}>
                        <form onSubmit={handleSubmit}>
                            {/* Datos personales */}
                            <h2 style={{
                                fontSize: '20px',
                                fontWeight: '700',
                                color: '#000',
                                marginBottom: '20px',
                                paddingBottom: '12px',
                                borderBottom: '2px solid #f0f0f0'
                            }}>
                                Datos Personales
                            </h2>

                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#333' }}>
                                    Nombre Completo
                                </label>
                                <input
                                    type="text"
                                    name="nombre"
                                    value={formData.nombre}
                                    onChange={handleChange}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '10px 12px',
                                        border: '1px solid #ddd',
                                        borderRadius: '6px',
                                        fontSize: '15px'
                                    }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#333' }}>
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            border: '1px solid #ddd',
                                            borderRadius: '6px',
                                            fontSize: '15px'
                                        }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#333' }}>
                                        Teléfono
                                    </label>
                                    <input
                                        type="tel"
                                        name="telefono"
                                        value={formData.telefono}
                                        onChange={handleChange}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            border: '1px solid #ddd',
                                            borderRadius: '6px',
                                            fontSize: '15px'
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Dirección de envío */}
                            <h2 style={{
                                fontSize: '20px',
                                fontWeight: '700',
                                color: '#000',
                                marginTop: '30px',
                                marginBottom: '20px',
                                paddingBottom: '12px',
                                borderBottom: '2px solid #f0f0f0'
                            }}>
                                Dirección de Envío
                            </h2>

                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#333' }}>
                                    Dirección Completa
                                </label>
                                <input
                                    type="text"
                                    name="direccion"
                                    value={formData.direccion}
                                    onChange={handleChange}
                                    required
                                    placeholder="Calle, número, distrito"
                                    style={{
                                        width: '100%',
                                        padding: '10px 12px',
                                        border: '1px solid #ddd',
                                        borderRadius: '6px',
                                        fontSize: '15px'
                                    }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#333' }}>
                                        Ciudad
                                    </label>
                                    <input
                                        type="text"
                                        name="ciudad"
                                        value={formData.ciudad}
                                        onChange={handleChange}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            border: '1px solid #ddd',
                                            borderRadius: '6px',
                                            fontSize: '15px'
                                        }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#333' }}>
                                        Código Postal
                                    </label>
                                    <input
                                        type="text"
                                        name="codigoPostal"
                                        value={formData.codigoPostal}
                                        onChange={handleChange}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            border: '1px solid #ddd',
                                            borderRadius: '6px',
                                            fontSize: '15px'
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Datos de pago */}
                            <h2 style={{
                                fontSize: '20px',
                                fontWeight: '700',
                                color: '#000',
                                marginTop: '30px',
                                marginBottom: '20px',
                                paddingBottom: '12px',
                                borderBottom: '2px solid #f0f0f0'
                            }}>
                                Datos de Pago
                            </h2>

                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#333' }}>
                                    Número de Tarjeta
                                </label>
                                <input
                                    type="text"
                                    name="cardNumber"
                                    value={formData.cardNumber}
                                    onChange={handleChange}
                                    required
                                    placeholder="0000 0000 0000 0000"
                                    maxLength="19"
                                    style={{
                                        width: '100%',
                                        padding: '10px 12px',
                                        border: '1px solid #ddd',
                                        borderRadius: '6px',
                                        fontSize: '15px'
                                    }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#333' }}>
                                        Fecha de Vencimiento
                                    </label>
                                    <input
                                        type="text"
                                        name="expiryDate"
                                        value={formData.expiryDate}
                                        onChange={handleChange}
                                        required
                                        placeholder="MM/AA"
                                        maxLength="5"
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            border: '1px solid #ddd',
                                            borderRadius: '6px',
                                            fontSize: '15px'
                                        }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#333' }}>
                                        CVV
                                    </label>
                                    <input
                                        type="text"
                                        name="cvv"
                                        value={formData.cvv}
                                        onChange={handleChange}
                                        required
                                        placeholder="123"
                                        maxLength="4"
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            border: '1px solid #ddd',
                                            borderRadius: '6px',
                                            fontSize: '15px'
                                        }}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                style={{
                                    width: '100%',
                                    backgroundColor: loading ? '#ccc' : '#28a745',
                                    color: '#ffffff',
                                    padding: '16px',
                                    borderRadius: '8px',
                                    border: 'none',
                                    fontSize: '18px',
                                    fontWeight: '700',
                                    cursor: loading ? 'not-allowed' : 'pointer',
                                    transition: 'all 0.2s ease',
                                    boxShadow: loading ? 'none' : '0 4px 12px rgba(40, 167, 69, 0.3)'
                                }}
                            >
                                {loading ? '⏳ Procesando...' : '🔒 Confirmar y Pagar'}
                            </button>
                        </form>
                    </div>

                    {/* Resumen del pedido */}
                    <div>
                        <div style={{
                            backgroundColor: '#ffffff',
                            borderRadius: '12px',
                            padding: '24px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                            position: 'sticky',
                            top: '80px'
                        }}>
                            <h2 style={{
                                fontSize: '20px',
                                fontWeight: '700',
                                color: '#000',
                                marginBottom: '20px',
                                paddingBottom: '12px',
                                borderBottom: '2px solid #f0f0f0'
                            }}>
                                Resumen del Pedido
                            </h2>

                            <div style={{ marginBottom: '16px' }}>
                                {cart.map(item => (
                                    <div key={item.id} style={{
                                        display: 'flex',
                                        gap: '12px',
                                        marginBottom: '12px',
                                        paddingBottom: '12px',
                                        borderBottom: '1px solid #f0f0f0'
                                    }}>
                                        <img
                                            src={`/imagenes/${item.producto.imagen}`}
                                            alt={item.producto.nombre}
                                            style={{
                                                width: '60px',
                                                height: '60px',
                                                objectFit: 'cover',
                                                borderRadius: '6px'
                                            }}
                                        />
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontSize: '14px', fontWeight: '600', color: '#000', margin: '0 0 4px 0' }}>
                                                {item.producto.nombre}
                                            </p>
                                            <p style={{ fontSize: '13px', color: '#666', margin: '0' }}>
                                                S/ {item.producto.precio} × {item.cantidad}
                                            </p>
                                        </div>
                                        <p style={{ fontSize: '15px', fontWeight: '700', color: '#000' }}>
                                            S/ {(item.producto.precio * item.cantidad).toFixed(2)}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div style={{
                                borderTop: '2px solid #f0f0f0',
                                paddingTop: '16px',
                                marginBottom: '16px'
                            }}>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: '8px',
                                    fontSize: '15px',
                                    color: '#666'
                                }}>
                                    <span>Subtotal</span>
                                    <span>S/ {total.toFixed(2)}</span>
                                </div>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: '12px',
                                    fontSize: '15px',
                                    color: '#666'
                                }}>
                                    <span>Envío</span>
                                    <span style={{ color: '#28a745', fontWeight: '600' }}>GRATIS</span>
                                </div>
                            </div>

                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '16px',
                                backgroundColor: '#f8f9fa',
                                borderRadius: '8px'
                            }}>
                                <span style={{ fontSize: '18px', fontWeight: '700', color: '#000' }}>
                                    Total
                                </span>
                                <span style={{ fontSize: '28px', fontWeight: '800', color: '#28a745' }}>
                                    S/ {total.toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
