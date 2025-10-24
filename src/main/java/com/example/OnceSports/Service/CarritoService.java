package com.example.OnceSports.Service;

import java.util.List;

import com.example.OnceSports.Entity.CarritoItem;
import com.example.OnceSports.Entity.Producto;
import com.example.OnceSports.Entity.Usuario;

public interface CarritoService {
    void agregarAlCarrito(Usuario usuario, Producto producto, int cantidad);
    void eliminarDelCarrito(Usuario usuario, Producto producto);
    void actualizarCantidad(Usuario usuario, Producto producto, int cantidad);
    List<CarritoItem> obtenerCarrito(Usuario usuario);
    double calcularTotal(Usuario usuario);
    void vaciarCarrito(Usuario usuario);
}
