package com.example.OnceSports.Service;

import com.example.OnceSports.DTO.CheckoutRequest;
import com.example.OnceSports.Entity.CarritoItem;
import com.example.OnceSports.Entity.DetallePedido;
import com.example.OnceSports.Entity.Pedido;
import com.example.OnceSports.Entity.Usuario;
import com.example.OnceSports.Repository.DetallePedidoRepository;
import com.example.OnceSports.Repository.PedidoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class PedidoServiceImpl implements PedidoService {

    @Autowired
    private CarritoService carritoService;

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private DetallePedidoRepository detallePedidoRepository;

    @Override
    @Transactional
    public Pedido crearPedido(Usuario usuario, CheckoutRequest checkoutRequest) {
        // 1. Obtener items del carrito
        List<CarritoItem> items = carritoService.obtenerCarrito(usuario);
        if (items.isEmpty()) {
            throw new RuntimeException("El carrito está vacío");
        }

        // 2. Calcular total
        double total = carritoService.calcularTotal(usuario);

        // 3. Procesar pago
        boolean pagoExitoso = paymentService.processPayment(
                checkoutRequest.getCardNumber(),
                checkoutRequest.getExpiryDate(),
                checkoutRequest.getCvv(),
                total);

        if (!pagoExitoso) {
            throw new RuntimeException("El pago fue rechazado");
        }

        // 4. Crear Pedido
        Pedido pedido = new Pedido();
        pedido.setUsuario(usuario);
        pedido.setFecha(LocalDateTime.now());
        pedido.setTotal(total);
        pedido.setEstado("COMPLETADO");

        pedido = pedidoRepository.save(pedido);

        // 5. Crear Detalles
        List<DetallePedido> detalles = new ArrayList<>();
        for (CarritoItem item : items) {
            DetallePedido detalle = new DetallePedido();
            detalle.setPedido(pedido);
            detalle.setProducto(item.getProducto());
            detalle.setCantidad(item.getCantidad());
            detalle.setPrecioUnitario(item.getProducto().getPrecio());

            detallePedidoRepository.save(detalle);
            detalles.add(detalle);
        }
        pedido.setDetalles(detalles);

        // 6. Vaciar carrito
        carritoService.vaciarCarrito(usuario);

        return pedido;
    }
}
