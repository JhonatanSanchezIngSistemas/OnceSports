package com.example.OnceSports.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "productos")
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;

    private String descripcion;

    private Double precio;

    private String imagen;

    private String temporada;

    public Producto(String nombre, String temporada, Double precio, String imagen) {
        this.nombre = nombre;
        this.temporada = temporada;
        this.precio = precio;
        this.imagen = imagen;
    }

    @Override
    public String toString() {
        return "Producto{" +
                "id=" + id +
                ", nombre='" + nombre + '\'' +
                ", descripcion='" + descripcion + '\'' +
                ", precio=" + precio +
                ", imagen='" + imagen + '\'' +
                ", temporada='" + temporada + '\'' +
                '}';
    }
    public String getImagenPath() {
        return "/imagenes/" + imagen;
    }
    public String getImagenPathCarrito() {
        return "/imagenes/carrito/" + imagen;
    }
}
