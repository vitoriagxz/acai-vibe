package com.acaivibe.backend.controller;

import com.acaivibe.backend.dto.PedidoRequest;
import com.acaivibe.backend.dto.PedidoResponse;
import com.acaivibe.backend.model.Pedido;
import com.acaivibe.backend.service.PedidoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/pedidos")
public class PedidoController {

    private final PedidoService service;

    public PedidoController(PedidoService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<PedidoResponse> criar(@Valid @RequestBody PedidoRequest request) {
        Pedido p = service.criar(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new PedidoResponse(p.getId(), p.getTotal(), p.getStatus()));
    }
}