package com.example.OnceSports.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.OnceSports.Entity.CarritoItem;
import com.example.OnceSports.Entity.Producto;
import com.example.OnceSports.Entity.Usuario;
import com.example.OnceSports.Repository.CarritoItemRepository;

@Service
public class CarritoServiceImpl implements CarritoService {

    @Autowired
    private CarritoItemRepository carritoItemRepository;

    @Override
    public void agregarAlCarrito(Usuario usuario, Producto producto, int cantidad) {
        Optional<CarritoItem> itemOpt = carritoItemRepository.findByUsuarioAndProducto(usuario, producto);
        if (itemOpt.isPresent()) {
            CarritoItem item = itemOpt.get();
            item.setCantidad(item.getCantidad() + cantidad);
            carritoItemRepository.save(item);
        } else {
            CarritoItem item = new CarritoItem();
            item.setUsuario(usuario);
            item.setProducto(producto);
            item.setCantidad(cantidad);
            carritoItemRepository.save(item);
        }
    }

    @Override
    public void eliminarDelCarrito(Usuario usuario, Producto producto) {
        carritoItemRepository.deleteByUsuarioAndProducto(usuario, producto);
    }

    @Override
    public void actualizarCantidad(Usuario usuario, Producto producto, int cantidad) {
        Optional<CarritoItem> itemOpt = carritoItemRepository.findByUsuarioAndProducto(usuario, producto);
        if (itemOpt.isPresent()) {
            CarritoItem item = itemOpt.get();
            item.setCantidad(cantidad);
            carritoItemRepository.save(item);
        }
    }

    @Override
    public List<CarritoItem> obtenerCarrito(Usuario usuario) {
        return carritoItemRepository.findByUsuario(usuario);
    }

    @Override
    public double calcularTotal(Usuario usuario) {
        List<CarritoItem> items = obtenerCarrito(usuario);
        return items.stream()
                .mapToDouble(item -> item.getProducto().getPrecio() * item.getCantidad())
                .sum();
    }

    @Override
    public void vaciarCarrito(Usuario usuario) {
        List<CarritoItem> items = obtenerCarrito(usuario);
        carritoItemRepository.deleteAll(items);
    }
}
