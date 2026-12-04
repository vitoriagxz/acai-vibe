package com.acaivibe.backend.dto;

import com.acaivibe.backend.model.StatusPedido;
import jakarta.validation.constraints.NotNull;

public record StatusRequest(@NotNull StatusPedido status) {
}