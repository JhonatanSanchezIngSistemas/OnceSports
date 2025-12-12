package com.example.OnceSports.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

import com.example.OnceSports.DTO.RegisterDTO;
import com.example.OnceSports.Entity.Usuario;
import com.example.OnceSports.Service.UsuarioService;

import jakarta.validation.Valid;

@Controller
public class RegistroController {

    @Autowired
    private UsuarioService usuarioService;

    @GetMapping("/registro")
    public String mostrarFormularioRegistro(Model model) {
        model.addAttribute("registerDTO", new RegisterDTO());
        return "register";
    }

    @PostMapping("/registro")
    public String procesarRegistro(@Valid @ModelAttribute("registerDTO") RegisterDTO registerDTO,
            BindingResult result,
            Model model) {
        if (result.hasErrors()) {
            return "register";
        }
        if (!registerDTO.getPassword().equals(registerDTO.getConfirmPassword())) {
            model.addAttribute("error", "Las contraseñas no coinciden.");
            return "register";
        }
        if (usuarioService.existeEmail(registerDTO.getEmail())) {
            model.addAttribute("error", "El correo ya está registrado.");
            return "register";
        }
        if (usuarioService.existeDni(registerDTO.getDni())) {
            model.addAttribute("error", "El DNI ya está registrado.");
            return "register";
        }
        Usuario usuario = new Usuario();
        usuario.setNombre(registerDTO.getNombre());
        usuario.setEmail(registerDTO.getEmail());
        usuario.setPassword(registerDTO.getPassword());
        usuario.setDni(registerDTO.getDni());
        String rol = registerDTO.getRol();
        if (rol == null || rol.isBlank()) {
            rol = "USER"; // Default role in uppercase
        }
        usuario.setRol(rol.toUpperCase()); // Store role in uppercase
        usuarioService.registrar(usuario);
        return "redirect:/login?exito";
    }
}
