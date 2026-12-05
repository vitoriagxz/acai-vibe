package com.acaivibe.backend.controller;

import com.acaivibe.backend.dto.PedidoDetalhe;
import com.acaivibe.backend.dto.PedidoRequest;
import com.acaivibe.backend.dto.PedidoResponse;
import com.acaivibe.backend.dto.StatusRequest;
import com.acaivibe.backend.model.Pedido;
import com.acaivibe.backend.service.PedidoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/pedidos")
public class PedidoController {

    private final PedidoService service;

    public PedidoController(PedidoService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<PedidoResponse> criar(@Valid @RequestBody PedidoRequest request,
                                                Authentication authentication) {
        Pedido p = service.criar(request, authentication.getName());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new PedidoResponse(p.getId(), p.getTotal(), p.getStatus()));
    }

    @GetMapping("/meus")
    public List<PedidoDetalhe> meus(Authentication authentication) {
        return service.listarDoCliente(authentication.getName());
    }

    @GetMapping
    public List<PedidoDetalhe> listar() {
        return service.listar();
    }

    @PatchMapping("/{id}/status")
    public PedidoDetalhe atualizarStatus(@PathVariable Long id, @Valid @RequestBody StatusRequest request) {
        return service.atualizarStatus(id, request.status());
    }
}