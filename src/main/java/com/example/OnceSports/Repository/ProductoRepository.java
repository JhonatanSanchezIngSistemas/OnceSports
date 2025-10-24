package com.example.OnceSports.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.OnceSports.Entity.Producto;

public interface ProductoRepository extends JpaRepository<Producto, Long> {

}
