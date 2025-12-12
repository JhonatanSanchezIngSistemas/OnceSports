package com.example.OnceSports.Service;

import com.example.OnceSports.DTO.CheckoutRequest;
import com.example.OnceSports.Entity.Pedido;
import com.example.OnceSports.Entity.Usuario;

public interface PedidoService {
    Pedido crearPedido(Usuario usuario, CheckoutRequest checkoutRequest);
}
