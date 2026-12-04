package com.acaivibe.backend.dto;

import com.acaivibe.backend.model.Tamanho;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.List;

public record PedidoRequest(
        @NotBlank String nome,
        @NotBlank @Pattern(regexp = "\\d{5}-\\d{3}") String cep,
        @NotBlank String rua,
        @NotBlank String numero,
        @NotBlank String bairro,
        @NotBlank String cidade,
        String complemento,
        String referencia,
        @NotNull Tamanho tamanho,
        @NotNull List<String> acompanhamentos,
        @NotBlank String pagamento,
        String troco,
        @Size(max = 500) String observacoes) {
}