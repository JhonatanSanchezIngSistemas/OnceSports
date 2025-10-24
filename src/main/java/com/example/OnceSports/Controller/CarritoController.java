package com.example.OnceSports.Controller;

import java.security.Principal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.example.OnceSports.Entity.CarritoItem;
import com.example.OnceSports.Entity.Producto;
import com.example.OnceSports.Entity.Usuario;
import com.example.OnceSports.Repository.CarritoItemRepository;
import com.example.OnceSports.Service.CarritoService;
import com.example.OnceSports.Service.ProductoService;
import com.example.OnceSports.Service.UsuarioService;

@Controller
public class CarritoController {

    @Autowired
    private CarritoService carritoService;

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private ProductoService productoService;

    @Autowired
    private CarritoItemRepository carritoItemRepository;

    @GetMapping("/carrito")
    public String verCarrito(Principal principal, Model model) {
        if (principal == null) {
            return "redirect:/login";
        }
        Usuario usuario = usuarioService.buscarPorEmail(principal.getName());
        List<CarritoItem> items = carritoService.obtenerCarrito(usuario);
        double total = carritoService.calcularTotal(usuario);
        model.addAttribute("items", items);
        model.addAttribute("total", total);
        return "carrito";
    }

    @PostMapping("/carrito/agregar")
    public String agregarAlCarrito(@RequestParam Long productoId, @RequestParam(defaultValue = "1") int cantidad, Principal principal) {
        if (principal == null) {
            return "redirect:/login";
        }
        Usuario usuario = usuarioService.buscarPorEmail(principal.getName());
        Producto producto = productoService.obtenerProductoPorId(productoId);
        if (producto != null) {
            carritoService.agregarAlCarrito(usuario, producto, cantidad);
        }
        return "redirect:/carrito";
    }

    @PostMapping("/carrito/eliminar")
    public String eliminarDelCarrito(@RequestParam Long itemId, Principal principal) {
        if (principal == null) {
            return "redirect:/login";
        }
        CarritoItem item = carritoItemRepository.findById(itemId).orElse(null);
        if (item != null && item.getUsuario().getEmail().equals(principal.getName())) {
            carritoService.eliminarDelCarrito(item.getUsuario(), item.getProducto());
        }
        return "redirect:/carrito";
    }

    @PostMapping("/carrito/actualizar")
    public String actualizarCantidad(@RequestParam Long itemId, @RequestParam int cantidad, Principal principal) {
        if (principal == null) {
            return "redirect:/login";
        }
        CarritoItem item = carritoItemRepository.findById(itemId).orElse(null);
        if (item != null && item.getUsuario().getEmail().equals(principal.getName())) {
            carritoService.actualizarCantidad(item.getUsuario(), item.getProducto(), cantidad);
        }
        return "redirect:/carrito";
    }
}
