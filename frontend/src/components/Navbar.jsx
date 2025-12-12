import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const [hoveredItem, setHoveredItem] = useState(null);

    // Debug: verificar si el usuario y su rol están disponibles
    console.log('Navbar - User:', user);
    console.log('Navbar - User Role:', user?.role);

    const linkStyle = (isHovered) => ({
        color: isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.9)',
        textDecoration: 'none',
        fontSize: '15px',
        fontWeight: '500',
        transition: 'all 0.2s ease',
        letterSpacing: '0.3px',
        cursor: 'pointer'
    });

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            backgroundColor: '#000000',
            padding: '12px 0',
            zIndex: 9999,
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 30px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                {/* Logo */}
                <Link
                    to="/"
                    style={{
                        color: '#ffffff',
                        fontSize: '22px',
                        fontWeight: '700',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        letterSpacing: '0.5px'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <img
                        src="/imagenes/logo.jpg"
                        alt="Logo"
                        width="35"
                        height="35"
                        style={{ borderRadius: '6px' }}
                    />
                    ONCE Sports
                </Link>

                {/* Menu Links */}
                <div style={{
                    display: 'flex',
                    gap: '35px',
                    alignItems: 'center'
                }}>
                    <a
                        href="#productos"
                        style={linkStyle(hoveredItem === 'productos')}
                        onMouseEnter={() => setHoveredItem('productos')}
                        onMouseLeave={() => setHoveredItem(null)}
                    >
                        Productos
                    </a>

                    <a
                        href="#mas-vendidos"
                        style={linkStyle(hoveredItem === 'vendidos')}
                        onMouseEnter={() => setHoveredItem('vendidos')}
                        onMouseLeave={() => setHoveredItem(null)}
                    >
                        Más Vendidos
                    </a>

                    <a
                        href="#contacto"
                        style={linkStyle(hoveredItem === 'contacto')}
                        onMouseEnter={() => setHoveredItem('contacto')}
                        onMouseLeave={() => setHoveredItem(null)}
                        data-bs-toggle="modal"
                        data-bs-target="#modalContacto"
                    >
                        Contacto
                    </a>

                    {/* Carrito */}
                    {user ? (
                        <Link
                            to="/carrito"
                            style={{
                                ...linkStyle(hoveredItem === 'carrito'),
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}
                            onMouseEnter={() => setHoveredItem('carrito')}
                            onMouseLeave={() => setHoveredItem(null)}
                        >
                            <i className="fas fa-shopping-cart"></i> Carrito
                        </Link>
                    ) : (
                        <span style={{
                            color: 'rgba(255, 255, 255, 0.4)',
                            fontSize: '15px',
                            fontWeight: '500',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            cursor: 'not-allowed'
                        }}>
                            <i className="fas fa-shopping-cart"></i> Carrito
                        </span>
                    )}

                    {/* Usuario / Login */}
                    {user ? (
                        <>
                            <span style={{
                                color: 'rgba(255, 255, 255, 0.85)',
                                fontSize: '15px',
                                fontWeight: '500',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '6px 12px',
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                borderRadius: '6px'
                            }}>
                                <i className="fas fa-user"></i> {user.username}
                            </span>

                            <a
                                href="#"
                                onClick={(e) => { e.preventDefault(); logout(); }}
                                style={{
                                    ...linkStyle(hoveredItem === 'logout'),
                                    color: hoveredItem === 'logout' ? '#ff6b6b' : 'rgba(255, 107, 107, 0.9)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px'
                                }}
                                onMouseEnter={() => setHoveredItem('logout')}
                                onMouseLeave={() => setHoveredItem(null)}
                            >
                                <i className="fas fa-sign-out-alt"></i> Cerrar sesión
                            </a>

                            {user?.role?.toUpperCase() === 'ADMIN' && (
                                <Link
                                    to="/admin"
                                    style={{
                                        backgroundColor: hoveredItem === 'admin' ? '#ffb300' : '#ffc107',
                                        color: '#000000',
                                        padding: '8px 18px',
                                        borderRadius: '6px',
                                        textDecoration: 'none',
                                        fontSize: '14px',
                                        fontWeight: '700',
                                        transition: 'all 0.2s ease',
                                        boxShadow: '0 2px 4px rgba(255, 193, 7, 0.3)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px'
                                    }}
                                    onMouseEnter={() => setHoveredItem('admin')}
                                    onMouseLeave={() => setHoveredItem(null)}
                                >
                                    <i className="fas fa-user-shield"></i> PANEL ADMIN
                                </Link>
                            )}
                        </>
                    ) : (
                        <Link
                            to="/login"
                            style={{
                                backgroundColor: hoveredItem === 'login' ? '#0056b3' : '#007bff',
                                color: '#ffffff',
                                padding: '9px 22px',
                                borderRadius: '6px',
                                textDecoration: 'none',
                                fontSize: '15px',
                                fontWeight: '600',
                                transition: 'all 0.2s ease',
                                boxShadow: '0 2px 6px rgba(0, 123, 255, 0.3)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}
                            onMouseEnter={() => setHoveredItem('login')}
                            onMouseLeave={() => setHoveredItem(null)}
                        >
                            <i className="fas fa-sign-in-alt"></i> Iniciar Sesión
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
