package com.example.OnceSports.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import com.example.OnceSports.Service.ProductoService;


@Controller
public class IndexController {

    @Autowired
    private ProductoService productoService;

    @GetMapping("/")
    public String index() {
        return "redirect:/Inicio";
    }

    @GetMapping({"/Inicio", "/inicio"})
    public String mostrarProductos(Model model) {
        model.addAttribute("productos", productoService.listarProductos());
        return "index";
    }

    
    
}
