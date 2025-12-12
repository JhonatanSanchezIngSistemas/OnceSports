import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function AdminPanel() {
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user || user?.role?.toUpperCase() !== 'ADMIN') {
            navigate('/');
        }
    }, [user, navigate]);

    if (!user || user?.role?.toUpperCase() !== 'ADMIN') {
        return null;
    }

    const adminCards = [
        {
            title: 'Gestionar Usuarios',
            description: 'Crear, editar y eliminar usuarios del sistema',
            icon: 'fa-users',
            link: '/admin/usuarios',
            color: '#007bff'
        },
        {
            title: 'Gestionar Productos',
            description: 'Administrar el catálogo de camisetas',
            icon: 'fa-tshirt',
            link: '/admin/productos',
            color: '#28a745'
        },
        {
            title: 'Ver Ventas',
            description: 'Historial de pedidos y ventas',
            icon: 'fa-chart-line',
            link: '/admin/ventas',
            color: '#ffc107'
        }
    ];

    return (
        <div style={{
            backgroundColor: '#f8f9fa',
            minHeight: '100vh',
            padding: '80px 20px 40px',
            marginTop: '59px'
        }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ marginBottom: '40px' }}>
                    <h1 style={{
                        fontSize: '36px',
                        fontWeight: '800',
                        color: '#000',
                        marginBottom: '12px'
                    }}>
                        ⚙️ Panel de Administración
                    </h1>
                    <p style={{
                        fontSize: '16px',
                        color: '#666'
                    }}>
                        Bienvenido, {user.username}. Administra tu tienda desde aquí.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '24px'
                }}>
                    {adminCards.map((card, index) => (
                        <Link
                            key={index}
                            to={card.link}
                            style={{
                                backgroundColor: '#ffffff',
                                borderRadius: '12px',
                                padding: '32px',
                                textDecoration: 'none',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                                transition: 'all 0.3s ease',
                                border: `3px solid transparent`
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-8px)';
                                e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
                                e.currentTarget.style.borderColor = card.color;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
                                e.currentTarget.style.borderColor = 'transparent';
                            }}
                        >
                            <div style={{
                                width: '60px',
                                height: '60px',
                                backgroundColor: card.color,
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '20px'
                            }}>
                                <i className={`fas ${card.icon}`} style={{
                                    fontSize: '28px',
                                    color: '#ffffff'
                                }}></i>
                            </div>
                            <h3 style={{
                                fontSize: '22px',
                                fontWeight: '700',
                                color: '#000',
                                marginBottom: '12px'
                            }}>
                                {card.title}
                            </h3>
                            <p style={{
                                fontSize: '15px',
                                color: '#666',
                                lineHeight: '1.5',
                                margin: '0'
                            }}>
                                {card.description}
                            </p>
                        </Link>
                    ))}
                </div>

                <div style={{
                    marginTop: '40px',
                    padding: '20px',
                    backgroundColor: '#e7f3ff',
                    borderRadius: '8px',
                    border: '1px solid #b3d9ff'
                }}>
                    <p style={{
                        fontSize: '14px',
                        color: '#004085',
                        margin: '0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        <i className="fas fa-info-circle"></i>
                        <span>Tienes acceso completo a todas las funciones de administración.</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
