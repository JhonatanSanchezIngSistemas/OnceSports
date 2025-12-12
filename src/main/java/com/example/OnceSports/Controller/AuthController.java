package com.example.OnceSports.Controller;

import com.example.OnceSports.DTO.AuthRequest;
import com.example.OnceSports.DTO.AuthResponse;
import com.example.OnceSports.Entity.Usuario;
import com.example.OnceSports.Security.JwtUtil;
import com.example.OnceSports.Service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserDetailsService userDetailsService;

    @PostMapping("/login")
    public ResponseEntity<?> createAuthenticationToken(@RequestBody AuthRequest authRequest) throws Exception {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getEmail(), authRequest.getPassword()));
        } catch (Exception e) {
            throw new Exception("Incorrect username or password", e);
        }

        final UserDetails userDetails = userDetailsService.loadUserByUsername(authRequest.getEmail());
        final Usuario usuario = usuarioService.buscarPorEmail(authRequest.getEmail());
        final String jwt = jwtUtil.generateToken(userDetails.getUsername(), usuario.getRol().toString());

        return ResponseEntity.ok(new AuthResponse(jwt, usuario.getNombre(), usuario.getRol().toString()));
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody Usuario usuario) {
        if (usuarioService.buscarPorEmail(usuario.getEmail()) != null) {
            return ResponseEntity.badRequest().body("El email ya está registrado");
        }
        usuarioService.registrar(usuario);
        return ResponseEntity.ok("Usuario registrado exitosamente");
    }
}
