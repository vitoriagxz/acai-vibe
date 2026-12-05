package com.acaivibe.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CadastroRequest(
        @NotBlank String nome,
        @NotNull @Min(1) @Max(120) Integer idade,
        @NotBlank @Email String email,
        @NotBlank @Size(min = 6, message = "A senha precisa ter pelo menos 6 caracteres") String senha) {
}