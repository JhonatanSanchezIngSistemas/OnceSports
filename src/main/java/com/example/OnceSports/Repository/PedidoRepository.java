package com.example.OnceSports.Repository;

import com.example.OnceSports.Entity.Pedido;
import com.example.OnceSports.Entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    List<Pedido> findByUsuario(Usuario usuario);
}
