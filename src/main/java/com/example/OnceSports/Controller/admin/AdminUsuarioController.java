package com.example.OnceSports.Controller.admin;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.example.OnceSports.Entity.Usuario;
import com.example.OnceSports.Service.UsuarioService;

import jakarta.validation.Valid;

@Controller
@RequestMapping("/admin/usuarios")
public class AdminUsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @GetMapping
    public String listarUsuarios(Model model) {
        model.addAttribute("usuarios", usuarioService.listarTodos());
        return "admin/usuarios";
    }

    @GetMapping("/nuevo")
    public String mostrarFormularioNuevoUsuario(Model model) {
        model.addAttribute("usuario", new Usuario());
        return "admin/nuevo-usuario";
    }

    @PostMapping("/nuevo")
    public String guardarNuevoUsuario(@Valid @ModelAttribute Usuario usuario, BindingResult result, Model model) {
        if (result.hasErrors()) {
            return "admin/nuevo-usuario";
        }
        if (usuarioService.existeEmail(usuario.getEmail())) {
            model.addAttribute("usuario", usuario);
            model.addAttribute("error", "El correo ya está registrado.");
            return "admin/nuevo-usuario";
        }
        if (usuarioService.existeDni(usuario.getDni())) {
            model.addAttribute("usuario", usuario);
            model.addAttribute("error", "El DNI ya está registrado.");
            return "admin/nuevo-usuario";
        }
        usuario.setPassword(passwordEncoder.encode(usuario.getPassword()));
        usuarioService.registrar(usuario);
        return "redirect:/admin/usuarios";
    }

    @GetMapping("/editar/{id}")
    public String mostrarEditarUsuario(@PathVariable Long id, Model model) {
        Usuario usuario = usuarioService.obtenerPorId(id);
        if (usuario == null) {
            model.addAttribute("error", "Usuario no encontrado.");
            return "redirect:/admin/usuarios";
        }
        model.addAttribute("usuario", usuario);
        return "admin/editar-usuario";
    }

    @PostMapping("/editar")
    public String procesarEditarUsuario(
            @Valid @ModelAttribute Usuario usuario,
            BindingResult result,
            @RequestParam(required = false) String nuevaPassword,
            Model model) {
        if (result.hasErrors()) {
            model.addAttribute("usuario", usuario);
            return "admin/editar-usuario";
        }

        Usuario usuarioExistente = usuarioService.obtenerPorId(usuario.getId());
        if (usuarioExistente == null) {
            model.addAttribute("error", "Usuario no encontrado.");
            return "redirect:/admin/usuarios";
        }

        usuarioExistente.setNombre(usuario.getNombre());
        usuarioExistente.setEmail(usuario.getEmail());
        usuarioExistente.setDni(usuario.getDni());
        usuarioExistente.setRol(usuario.getRol());

        if (nuevaPassword != null && !nuevaPassword.isBlank()) {
            usuarioExistente.setPassword(passwordEncoder.encode(nuevaPassword));
        }
        usuarioService.actualizar(usuarioExistente);

        return "redirect:/admin/usuarios";
    }

    @PostMapping("/eliminar/{id}")
    public String eliminarUsuario(@PathVariable Long id, Model model) {
        Usuario usuario = usuarioService.obtenerPorId(id);
        if (usuario == null) {
            model.addAttribute("error", "Usuario no encontrado.");
            return "redirect:/admin/usuarios";
        }
        usuarioService.eliminar(id);
        return "redirect:/admin/usuarios";
    }
}
