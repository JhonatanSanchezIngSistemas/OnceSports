import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context';

export default function ProductCard({ producto }) {
    const { user } = useAuth();
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const handleAddToCart = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        const result = await addToCart(producto.id, 1);

        if (result.success) {
            // Mostrar modal de confirmación
            const modalEl = document.getElementById('modalCompra');
            if (modalEl) {
                // Si Bootstrap está disponible globalmente
                if (window.bootstrap) {
                    const modal = new window.bootstrap.Modal(modalEl);
                    modal.show();
                } else {
                    // Fallback: mostrar modal manualmente
                    modalEl.classList.add('show');
                    modalEl.style.display = 'block';
                    document.body.classList.add('modal-open');

                    // Crear backdrop
                    const backdrop = document.createElement('div');
                    backdrop.className = 'modal-backdrop fade show';
                    document.body.appendChild(backdrop);

                    // Cerrar al hacer click en botones
                    setTimeout(() => {
                        const closeButtons = modalEl.querySelectorAll('[data-bs-dismiss="modal"]');
                        closeButtons.forEach(btn => {
                            btn.onclick = () => {
                                modalEl.classList.remove('show');
                                modalEl.style.display = 'none';
                                document.body.classList.remove('modal-open');
                                backdrop.remove();
                            };
                        });
                    }, 100);
                }
            }
        } else {
            alert(result.message || 'Error al agregar al carrito');
        }
    };

    return (
        <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            overflow: 'hidden',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
        }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
            }}
        >
            <img
                src={`/imagenes/${producto.imagen}`}
                alt={producto.nombre}
                style={{
                    width: '100%',
                    height: '320px',
                    objectFit: 'cover',
                    borderBottom: '2px solid #f0f0f0'
                }}
            />

            <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                    <h5 style={{
                        fontSize: '18px',
                        fontWeight: '700',
                        color: '#000',
                        marginBottom: '12px',
                        lineHeight: '1.3'
                    }}>
                        {producto.nombre}
                    </h5>
                    <p style={{
                        fontSize: '24px',
                        fontWeight: '800',
                        color: '#28a745',
                        margin: '0 0 16px 0'
                    }}>
                        S/ {producto.precio}
                    </p>
                </div>

                <button
                    onClick={handleAddToCart}
                    disabled={!user}
                    style={{
                        backgroundColor: user ? '#007bff' : '#e0e0e0',
                        color: user ? '#ffffff' : '#999999',
                        border: 'none',
                        padding: '12px 20px',
                        borderRadius: '8px',
                        fontSize: '15px',
                        fontWeight: '600',
                        cursor: user ? 'pointer' : 'not-allowed',
                        width: '100%',
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                    }}
                    onMouseEnter={(e) => {
                        if (user) {
                            e.currentTarget.style.backgroundColor = '#0056b3';
                            e.currentTarget.style.transform = 'scale(1.02)';
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (user) {
                            e.currentTarget.style.backgroundColor = '#007bff';
                            e.currentTarget.style.transform = 'scale(1)';
                        }
                    }}
                >
                    <i className="fas fa-cart-plus"></i>
                    {user ? 'Agregar al Carrito' : 'Iniciar sesión para comprar'}
                </button>
            </div>
        </div>
    );
}
