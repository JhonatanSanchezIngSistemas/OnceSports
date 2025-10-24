package com.example.OnceSports.DTO;

import com.example.OnceSports.Validator.UniqueEmail;
import com.example.OnceSports.Validator.ValidPassword;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class RegisterDTO {
    @NotBlank
    private String nombre;

    @NotBlank
    @Email
    @UniqueEmail
    private String email;

    @NotBlank
    @ValidPassword
    private String password;

    private String confirmPassword;

    private String dni;
    
    private String rol; // valor por defecto
}
