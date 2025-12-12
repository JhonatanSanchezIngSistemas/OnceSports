import { Link } from 'react-router-dom';
import { useCart } from '../context';
import { useState } from 'react';

export default function Cart() {
    const { cart, total, updateQuantity, removeFromCart, clearCart } = useCart();
    const [removingId, setRemovingId] = useState(null);

    const handleRemove = (id) => {
        setRemovingId(id);
        setTimeout(() => {
            removeFromCart(id);
            setRemovingId(null);
        }, 300);
    };

    if (cart.length === 0) {
        return (
            <div style={{
                minHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px 20px',
                marginTop: '60px'
            }}>
                <div style={{
                    textAlign: 'center',
                    maxWidth: '500px'
                }}>
                    <i className="fas fa-shopping-cart" style={{
                        fontSize: '80px',
                        color: '#ddd',
                        marginBottom: '20px'
                    }}></i>
                    <h2 style={{
                        fontSize: '32px',
                        fontWeight: '700',
                        color: '#333',
                        marginBottom: '12px'
                    }}>
                        Tu carrito está vacío
                    </h2>
                    <p style={{
                        fontSize: '16px',
                        color: '#666',
                        marginBottom: '30px'
                    }}>
                        ¡Agrega algunos productos increíbles!
                    </p>
                    <Link to="/" style={{
                        backgroundColor: '#007bff',
                        color: '#ffffff',
                        padding: '12px 32px',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        fontSize: '16px',
                        fontWeight: '600',
                        display: 'inline-block',
                        transition: 'all 0.2s ease'
                    }}>
                        Ver Productos
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            backgroundColor: '#f8f9fa',
            minHeight: '100vh',
            padding: '80px 20px 40px',
            marginTop: '59px'
        }}>
            <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: '30px' }}>
                    <h1 style={{
                        fontSize: '36px',
                        fontWeight: '800',
                        color: '#000',
                        marginBottom: '8px'
                    }}>
                        🛒 Tu Carrito
                    </h1>
                    <p style={{
                        fontSize: '16px',
                        color: '#666'
                    }}>
                        {cart.length} {cart.length === 1 ? 'producto' : 'productos'} en tu carrito
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 350px',
                    gap: '30px',
                    alignItems: 'start'
                }}>
                    {/* Lista de productos */}
                    <div>
                        {cart.map(item => (
                            <div
                                key={item.id}
                                style={{
                                    backgroundColor: '#ffffff',
                                    borderRadius: '12px',
                                    padding: '20px',
                                    marginBottom: '16px',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                                    display: 'flex',
                                    gap: '20px',
                                    alignItems: 'center',
                                    transition: 'all 0.3s ease',
                                    opacity: removingId === item.id ? 0.5 : 1,
                                    transform: removingId === item.id ? 'scale(0.95)' : 'scale(1)'
                                }}
                            >
                                {/* Imagen */}
                                <img
                                    src={`/imagenes/${item.producto.imagen}`}
                                    alt={item.producto.nombre}
                                    style={{
                                        width: '120px',
                                        height: '120px',
                                        objectFit: 'cover',
                                        borderRadius: '8px',
                                        border: '2px solid #f0f0f0'
                                    }}
                                />

                                {/* Info del producto */}
                                <div style={{ flex: 1 }}>
                                    <h3 style={{
                                        fontSize: '18px',
                                        fontWeight: '700',
                                        color: '#000',
                                        marginBottom: '8px'
                                    }}>
                                        {item.producto.nombre}
                                    </h3>
                                    <p style={{
                                        fontSize: '20px',
                                        fontWeight: '700',
                                        color: '#28a745',
                                        margin: '0'
                                    }}>
                                        S/ {item.producto.precio}
                                    </p>
                                </div>

                                {/* Controles de cantidad */}
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    backgroundColor: '#f8f9fa',
                                    padding: '8px 16px',
                                    borderRadius: '8px'
                                }}>
                                    <button
                                        onClick={() => updateQuantity(item.id, 'decrement')}
                                        style={{
                                            backgroundColor: '#ffffff',
                                            border: '1px solid #ddd',
                                            borderRadius: '6px',
                                            width: '32px',
                                            height: '32px',
                                            fontSize: '18px',
                                            color: '#333',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s ease'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e9ecef'}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
                                    >
                                        −
                                    </button>
                                    <span style={{
                                        fontSize: '18px',
                                        fontWeight: '700',
                                        color: '#000',
                                        minWidth: '30px',
                                        textAlign: 'center'
                                    }}>
                                        {item.cantidad}
                                    </span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 'increment')}
                                        style={{
                                            backgroundColor: '#ffffff',
                                            border: '1px solid #ddd',
                                            borderRadius: '6px',
                                            width: '32px',
                                            height: '32px',
                                            fontSize: '18px',
                                            color: '#333',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s ease'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e9ecef'}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
                                    >
                                        +
                                    </button>
                                </div>

                                {/* Subtotal y eliminar */}
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'flex-end',
                                    gap: '12px'
                                }}>
                                    <p style={{
                                        fontSize: '22px',
                                        fontWeight: '800',
                                        color: '#000',
                                        margin: '0'
                                    }}>
                                        S/ {(item.producto.precio * item.cantidad).toFixed(2)}
                                    </p>
                                    <button
                                        onClick={() => handleRemove(item.id)}
                                        style={{
                                            backgroundColor: 'transparent',
                                            border: 'none',
                                            color: '#dc3545',
                                            fontSize: '14px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            padding: '6px 12px',
                                            borderRadius: '6px',
                                            transition: 'all 0.2s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = '#fee';
                                            e.currentTarget.style.color = '#a71d2a';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = 'transparent';
                                            e.currentTarget.style.color = '#dc3545';
                                        }}
                                    >
                                        <i className="fas fa-trash"></i> Eliminar
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Resumen del pedido */}
                    <div style={{
                        position: 'sticky',
                        top: '80px'
                    }}>
                        <div style={{
                            backgroundColor: '#ffffff',
                            borderRadius: '12px',
                            padding: '24px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                        }}>
                            <h2 style={{
                                fontSize: '20px',
                                fontWeight: '700',
                                color: '#000',
                                marginBottom: '20px',
                                paddingBottom: '16px',
                                borderBottom: '2px solid #f0f0f0'
                            }}>
                                Resumen del Pedido
                            </h2>

                            <div style={{ marginBottom: '16px' }}>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: '12px',
                                    fontSize: '16px',
                                    color: '#666'
                                }}>
                                    <span>Subtotal</span>
                                    <span>S/ {total.toFixed(2)}</span>
                                </div>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: '12px',
                                    fontSize: '16px',
                                    color: '#666'
                                }}>
                                    <span>Envío</span>
                                    <span style={{ color: '#28a745', fontWeight: '600' }}>GRATIS</span>
                                </div>
                            </div>

                            <div style={{
                                borderTop: '2px solid #f0f0f0',
                                paddingTop: '16px',
                                marginBottom: '24px'
                            }}>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <span style={{
                                        fontSize: '18px',
                                        fontWeight: '700',
                                        color: '#000'
                                    }}>Total</span>
                                    <span style={{
                                        fontSize: '28px',
                                        fontWeight: '800',
                                        color: '#28a745'
                                    }}>
                                        S/ {total.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            <Link
                                to="/checkout"
                                style={{
                                    display: 'block',
                                    width: '100%',
                                    backgroundColor: '#28a745',
                                    color: '#ffffff',
                                    padding: '16px',
                                    borderRadius: '8px',
                                    textAlign: 'center',
                                    textDecoration: 'none',
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    marginBottom: '12px',
                                    transition: 'all 0.2s ease',
                                    boxShadow: '0 4px 8px rgba(40, 167, 69, 0.3)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#218838';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 6px 12px rgba(40, 167, 69, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#28a745';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 8px rgba(40, 167, 69, 0.3)';
                                }}
                            >
                                <i className="fas fa-lock"></i> Proceder al Pago
                            </Link>

                            <button
                                onClick={clearCart}
                                style={{
                                    width: '100%',
                                    backgroundColor: 'transparent',
                                    color: '#dc3545',
                                    border: '1px solid #dc3545',
                                    padding: '12px',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#dc3545';
                                    e.currentTarget.style.color = '#ffffff';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                    e.currentTarget.style.color = '#dc3545';
                                }}
                            >
                                <i className="fas fa-trash-alt"></i> Vaciar Carrito
                            </button>
                        </div>

                        {/* Continuar comprando */}
                        <Link
                            to="/"
                            style={{
                                display: 'block',
                                marginTop: '16px',
                                textAlign: 'center',
                                color: '#007bff',
                                textDecoration: 'none',
                                fontSize: '15px',
                                fontWeight: '600',
                                padding: '12px'
                            }}
                        >
                            ← Continuar Comprando
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
