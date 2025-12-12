package com.example.OnceSports.Controller;

import com.example.OnceSports.DTO.CartRequest;
import com.example.OnceSports.Entity.CarritoItem;
import com.example.OnceSports.Entity.Producto;
import com.example.OnceSports.Entity.Usuario;
import com.example.OnceSports.Repository.CarritoItemRepository;
import com.example.OnceSports.Service.CarritoService;
import com.example.OnceSports.Service.ProductoService;
import com.example.OnceSports.Service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/carrito")
public class CarritoController {

    @Autowired
    private CarritoService carritoService;

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private ProductoService productoService;

    @Autowired
    private CarritoItemRepository carritoItemRepository;

    @GetMapping
    public ResponseEntity<?> verCarrito(Principal principal) {
        Usuario usuario = usuarioService.buscarPorEmail(principal.getName());
        List<CarritoItem> items = carritoService.obtenerCarrito(usuario);
        double total = carritoService.calcularTotal(usuario);

        Map<String, Object> response = new HashMap<>();
        response.put("items", items);
        response.put("total", total);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/agregar")
    public ResponseEntity<?> agregarAlCarrito(@RequestBody CartRequest request, Principal principal) {
        Usuario usuario = usuarioService.buscarPorEmail(principal.getName());
        Producto producto = productoService.obtenerProductoPorId(request.getProductoId());

        if (producto != null) {
            carritoService.agregarAlCarrito(usuario, producto, request.getCantidad());
            return ResponseEntity.ok("Producto agregado al carrito");
        }
        return ResponseEntity.badRequest().body("Producto no encontrado");
    }

    @PostMapping("/actualizar")
    public ResponseEntity<?> actualizarCantidad(@RequestBody CartRequest request, Principal principal) {
        // Usuario usuario = usuarioService.buscarPorEmail(principal.getName()); // No
        // se usa en este método
        CarritoItem item = carritoItemRepository.findById(request.getItemId()).orElse(null);

        if (item != null && item.getUsuario().getEmail().equals(principal.getName())) {
            // Si la cantidad es positiva, actualizamos (podría ser lógica de
            // incrementar/decrementar)
            // Aquí simplificamos: si cantidad > 0 set, si no error o borrar
            // Pero para mantener compatibilidad con lógica anterior de
            // incrementar/decrementar:
            // Vamos a asumir que el frontend maneja la lógica de qué enviar o usamos
            // endpoints separados

            // Implementación simple: actualizar a cantidad específica si se envía
            // O usar endpoints específicos para incrementar/decrementar

            // Por ahora, usaremos la lógica de incrementar/decrementar basada en endpoints
            // separados para ser más claros
            return ResponseEntity.badRequest().body("Use endpoints específicos para incrementar/decrementar");
        }
        return ResponseEntity.badRequest().body("Item no válido");
    }

    @PostMapping("/incrementar")
    public ResponseEntity<?> incrementar(@RequestBody CartRequest request, Principal principal) {
        Usuario usuario = usuarioService.buscarPorEmail(principal.getName());
        carritoService.incrementarCantidad(request.getItemId(), usuario);
        return ResponseEntity.ok(getCartSummary(usuario));
    }

    @PostMapping("/decrementar")
    public ResponseEntity<?> decrementar(@RequestBody CartRequest request, Principal principal) {
        Usuario usuario = usuarioService.buscarPorEmail(principal.getName());
        carritoService.decrementarCantidad(request.getItemId(), usuario);
        return ResponseEntity.ok(getCartSummary(usuario));
    }

    @DeleteMapping("/{itemId}")
    public ResponseEntity<?> eliminarDelCarrito(@PathVariable Long itemId, Principal principal) {
        Usuario usuario = usuarioService.buscarPorEmail(principal.getName());
        CarritoItem item = carritoItemRepository.findById(itemId).orElse(null);

        if (item != null && item.getUsuario().getEmail().equals(principal.getName())) {
            carritoService.eliminarDelCarrito(usuario, item.getProducto());
            return ResponseEntity.ok(getCartSummary(usuario));
        }
        return ResponseEntity.badRequest().body("Item no encontrado");
    }

    @DeleteMapping
    public ResponseEntity<?> vaciarCarrito(Principal principal) {
        Usuario usuario = usuarioService.buscarPorEmail(principal.getName());
        carritoService.vaciarCarrito(usuario);
        return ResponseEntity.ok("Carrito vaciado");
    }

    private Map<String, Object> getCartSummary(Usuario usuario) {
        Map<String, Object> response = new HashMap<>();
        response.put("total", carritoService.calcularTotal(usuario));
        response.put("items", carritoService.obtenerCarrito(usuario));
        return response;
    }
}
