package com.example.OnceSports.DTO;

import lombok.Data;

@Data
public class CartRequest {
    private Long productoId;
    private Long itemId;
    private int cantidad;
}
