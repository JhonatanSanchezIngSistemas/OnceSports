import React from 'react';

export default function Modals() {
    return (
        <>
            {/* Modal Guía de Tallas */}
            <div className="modal fade" id="modalTallas" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Guía de Tallas</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body text-center">
                            <img src="/imagenes/guia_tallas.jpg" alt="Guía de Tallas" className="img-fluid" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal Promociones */}
            <div className="modal fade" id="modalPromociones" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Promociones</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body text-center">
                            <img src="/imagenes/promo-polos.jpg" alt="Promociones" className="img-fluid" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal Contacto */}
            <div className="modal fade" id="modalContacto" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Contacto</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <p>WhatsApp: <a href="https://wa.me/573016479031" target="_blank" rel="noreferrer">+51 964894710</a></p>
                            <p>Email: u22232808@utp.edu.pe</p>
                            <p>WhatsApp: <a href="https://wa.me/573016479031" target="_blank" rel="noreferrer">+51 901144178</a></p>
                            <p>Email: u24307024@utp.edu.pe</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal Compra (Success) */}
            <div className="modal fade" id="modalCompra" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-body text-center">
                            <h5>¡Producto agregado al carrito!</h5>
                            <p>Continúa navegando o finaliza tu compra.</p>
                            <button className="btn btn-secondary me-2" data-bs-dismiss="modal">Seguir comprando</button>
                            <a href="/carrito" className="btn btn-primary">Ir al carrito</a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
