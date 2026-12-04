package com.acaivibe.backend.dto;

import com.acaivibe.backend.model.StatusPedido;

import java.math.BigDecimal;

public record PedidoResponse(Long id, BigDecimal total, StatusPedido status) {
}