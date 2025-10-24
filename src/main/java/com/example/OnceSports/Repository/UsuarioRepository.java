package com.example.OnceSports.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.OnceSports.Entity.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    boolean existsByEmail(String email);
    boolean existsByDni(String dni);

    Optional<Usuario> findByEmail(String email);
    Optional<Usuario> findByNombre(String nombre);
}

