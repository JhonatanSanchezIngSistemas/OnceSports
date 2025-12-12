import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function OrderSuccess() {
    useEffect(() => {
        // Scroll to top on mount
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{
            backgroundColor: '#f8f9fa',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 20px',
            marginTop: '59px'
        }}>
            <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '50px 40px',
                maxWidth: '600px',
                textAlign: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
            }}>
                {/* Ícono de éxito */}
                <div style={{
                    width: '100px',
                    height: '100px',
                    backgroundColor: '#28a745',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 30px',
                    animation: 'scaleIn 0.5s ease'
                }}>
                    <i className="fas fa-check" style={{
                        fontSize: '50px',
                        color: '#ffffff'
                    }}></i>
                </div>

                <h1 style={{
                    fontSize: '32px',
                    fontWeight: '800',
                    color: '#000',
                    marginBottom: '16px'
                }}>
                    ¡Pedido Confirmado!
                </h1>

                <p style={{
                    fontSize: '18px',
                    color: '#666',
                    marginBottom: '12px',
                    lineHeight: '1.6'
                }}>
                    Tu pedido ha sido procesado exitosamente.
                </p>

                <p style={{
                    fontSize: '16px',
                    color: '#999',
                    marginBottom: '30px'
                }}>
                    Recibirás un correo con los detalles de tu compra.
                </p>

                <div style={{
                    backgroundColor: '#f8f9fa',
                    padding: '20px',
                    borderRadius: '12px',
                    marginBottom: '30px'
                }}>
                    <p style={{
                        fontSize: '14px',
                        color: '#666',
                        marginBottom: '8px'
                    }}>
                        Número de Orden
                    </p>
                    <p style={{
                        fontSize: '24px',
                        fontWeight: '700',
                        color: '#000',
                        fontFamily: 'monospace',
                        letterSpacing: '1px'
                    }}>
                        #{Math.random().toString(36).substr(2, 9).toUpperCase()}
                    </p>
                </div>

                <div style={{
                    display: 'flex',
                    gap: '12px',
                    justifyContent: 'center',
                    flexWrap: 'wrap'
                }}>
                    <Link
                        to="/"
                        style={{
                            backgroundColor: '#007bff',
                            color: '#ffffff',
                            padding: '14px 32px',
                            borderRadius: '8px',
                            textDecoration: 'none',
                            fontSize: '16px',
                            fontWeight: '600',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0056b3'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#007bff'}
                    >
                        <i className="fas fa-home"></i> Volver al Inicio
                    </Link>
                </div>

                <style>{`
                    @keyframes scaleIn {
                        from {
                            transform: scale(0);
                            opacity: 0;
                        }
                        to {
                            transform: scale(1);
                            opacity: 1;
                        }
                    }
                `}</style>
            </div>
        </div>
    );
}
