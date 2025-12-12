import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Modals from '../components/Modals';
import ProductCard from '../components/ProductCard';

export default function Home() {
    const [products, setProducts] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        api.get('/api/productos').then(res => setProducts(res.data)).catch(console.error);
    }, []);

    return (
        <div>
            {/* Header / Encabezado */}
            <header style={{
                background: 'linear-gradient(135deg, #000000 0%, #F16623 100%)',
                color: '#ffffff',
                textAlign: 'center',
                padding: '80px 20px 60px',
                marginTop: '59px'
            }}>
                <div className="container">
                    <h1 style={{
                        fontSize: '56px',
                        fontWeight: '800',
                        marginBottom: '20px',
                        letterSpacing: '1px',
                        textShadow: '2px 2px 8px rgba(0,0,0,0.3)'
                    }}>
                        Bienvenido a ONCE Sports
                    </h1>
                    <p style={{
                        fontSize: '22px',
                        fontWeight: '400',
                        marginBottom: '0',
                        opacity: '0.95',
                        letterSpacing: '0.5px'
                    }}>
                        Las mejores camisetas de fútbol en un solo lugar
                    </p>

                    {/* Mensaje personalizado solo si el usuario ha iniciado sesión */}
                    {user && (
                        <div style={{
                            marginTop: '30px',
                            padding: '15px 30px',
                            backgroundColor: 'rgba(255, 255, 255, 0.15)',
                            borderRadius: '12px',
                            display: 'inline-block',
                            backdropFilter: 'blur(10px)'
                        }}>
                            <h4 style={{
                                fontSize: '20px',
                                fontWeight: '600',
                                margin: '0',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                justifyContent: 'center'
                            }}>
                                <span>Hola, </span>
                                <span style={{ fontWeight: '700', color: '#ffc107' }}>{user.username}</span>
                                {user?.role?.toUpperCase() === 'ADMIN' && (
                                    <span style={{
                                        backgroundColor: '#ffc107',
                                        color: '#000',
                                        padding: '4px 12px',
                                        borderRadius: '6px',
                                        fontSize: '14px',
                                        fontWeight: '700',
                                        marginLeft: '8px'
                                    }}>
                                        ADMIN
                                    </span>
                                )}
                            </h4>
                        </div>
                    )}
                </div>
            </header>

            {/* Carrusel Más Vendidos */}
            <section id="mas-vendidos" style={{ padding: '60px 0', backgroundColor: '#f8f9fa' }}>
                <div className="container">
                    <h2 style={{
                        textAlign: 'center',
                        marginBottom: '40px',
                        fontSize: '38px',
                        fontWeight: '700',
                        color: '#000',
                        letterSpacing: '0.5px'
                    }}>
                        ⚽ Más Vendidos
                    </h2>
                    <div id="carouselMasVendidos" className="carousel slide" data-bs-ride="carousel" style={{
                        borderRadius: '16px',
                        overflow: 'hidden',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
                    }}>
                        <div className="carousel-inner">
                            <div className="carousel-item active">
                                <img src="/imagenes/realmadrid24-25_local.jpg" className="d-block w-100" alt="Camiseta Real Madrid" style={{
                                    maxHeight: '500px',
                                    objectFit: 'contain'
                                }} />
                            </div>
                            <div className="carousel-item">
                                <img src="/imagenes/psg24-25_local.jpg" className="d-block w-100" alt="Camiseta PSG" style={{
                                    maxHeight: '500px',
                                    objectFit: 'contain'
                                }} />
                            </div>
                            <div className="carousel-item">
                                <img src="/imagenes/argentina24-25_local.jpg" className="d-block w-100" alt="Camiseta Argentina" style={{
                                    maxHeight: '500px',
                                    objectFit: 'contain'
                                }} />
                            </div>
                        </div>
                        <button className="carousel-control-prev" type="button" data-bs-target="#carouselMasVendidos" data-bs-slide="prev">
                            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Anterior</span>
                        </button>
                        <button className="carousel-control-next" type="button" data-bs-target="#carouselMasVendidos" data-bs-slide="next">
                            <span className="carousel-control-next-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Siguiente</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* Productos */}
            <section id="productos" className="container py-5">
                <div className="row g-4">
                    {products.map(producto => (
                        <div className="col-lg-4 col-md-6 col-sm-12" key={producto.id}>
                            <ProductCard producto={producto} />
                        </div>
                    ))}
                </div>
            </section>

            {/* Botones Flotantes */}
            <button className="btn btn-info position-fixed end-0 me-3" style={{ bottom: '90px', zIndex: 1050 }} data-bs-toggle="modal" data-bs-target="#modalTallas">
                Guía de Tallas
            </button>
            <button className="btn btn-danger position-fixed end-0 me-3" style={{ bottom: '20px', zIndex: 1050 }} data-bs-toggle="modal" data-bs-target="#modalPromociones">
                Promociones
            </button>

            {/* Modales */}
            <Modals />
        </div>
    );
}
