package com.example.OnceSports.Controller;

import com.example.OnceSports.DTO.CheckoutRequest;
import com.example.OnceSports.Entity.Pedido;
import com.example.OnceSports.Entity.Usuario;
import com.example.OnceSports.Service.PedidoService;
import com.example.OnceSports.Service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {

    @Autowired
    private PedidoService pedidoService;

    @Autowired
    private UsuarioService usuarioService;

    @PostMapping("/checkout")
    public ResponseEntity<?> checkout(@RequestBody CheckoutRequest request, Principal principal) {
        try {
            Usuario usuario = usuarioService.buscarPorEmail(principal.getName());
            Pedido pedido = pedidoService.crearPedido(usuario, request);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Pedido realizado con éxito");
            response.put("pedidoId", pedido.getId());
            return ResponseEntity.ok(response);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
