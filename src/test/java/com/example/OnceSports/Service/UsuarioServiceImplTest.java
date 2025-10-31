package com.example.OnceSports.Service;

import com.example.OnceSports.Entity.Usuario;
import com.example.OnceSports.Repository.UsuarioRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UsuarioServiceImplTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UsuarioServiceImpl usuarioService;

    @Test
    void testRegistrarUsuarioExitoso() {
        // Arrange
        Usuario usuario = new Usuario();
        usuario.setEmail("test@example.com");
        usuario.setDni("12345678");
        usuario.setPassword("password");

        when(usuarioRepository.existsByEmail("test@example.com")).thenReturn(false);
        when(usuarioRepository.existsByDni("12345678")).thenReturn(false);
        when(usuarioRepository.save(any(Usuario.class))).thenReturn(usuario);

        // Act
        boolean result = usuarioService.registrarUsuario(usuario);

        // Assert
        assertTrue(result);
        verify(usuarioRepository).save(any(Usuario.class));
    }

    @Test
    void testRegistrarFallaPorEmailExistente() {
        // Arrange
        Usuario usuario = new Usuario();
        usuario.setEmail("existing@example.com");
        usuario.setDni("12345678");

        when(usuarioRepository.existsByEmail("existing@example.com")).thenReturn(true);

        // Act
        boolean result = usuarioService.registrarUsuario(usuario);

        // Assert
        assertFalse(result);
        verify(usuarioRepository, never()).save(any(Usuario.class));
    }
}
