package com.acaivibe.backend.model;

import java.math.BigDecimal;

public enum Tamanho {
    PEQUENO(new BigDecimal("14")),
    MEDIO(new BigDecimal("19")),
    GRANDE(new BigDecimal("25"));

    private final BigDecimal preco;

    Tamanho(BigDecimal preco) {
        this.preco = preco;
    }

    public BigDecimal getPreco() {
        return preco;
    }
}