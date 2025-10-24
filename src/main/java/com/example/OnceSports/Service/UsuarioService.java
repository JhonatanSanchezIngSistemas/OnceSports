package com.example.OnceSports.Service;

import java.util.List;

import com.example.OnceSports.Entity.Usuario;

public interface UsuarioService {
    Usuario registrar(Usuario usuario);
    Usuario verificarCredenciales(String email, String password);
    boolean existeEmail(String email);
    boolean existeDni(String dni);
    boolean registrarUsuario(Usuario usuario);
    List<Usuario> listarTodos();
    Usuario obtenerPorId(Long id);
    void actualizar(Usuario usuario);
    void eliminar(Long id);
    Usuario buscarPorEmail(String email);
}