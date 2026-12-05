package com.acaivibe.backend.controller;

import com.acaivibe.backend.dto.CadastroRequest;
import com.acaivibe.backend.dto.UsuarioResponse;
import com.acaivibe.backend.model.Usuario;
import com.acaivibe.backend.repository.UsuarioRepository;
import com.acaivibe.backend.service.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UsuarioService service;
    private final UsuarioRepository repository;

    public AuthController(UsuarioService service, UsuarioRepository repository) {
        this.service = service;
        this.repository = repository;
    }

    @PostMapping("/cadastro")
    public ResponseEntity<UsuarioResponse> cadastrar(@Valid @RequestBody CadastroRequest request) {
        Usuario u = service.cadastrar(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(UsuarioResponse.de(u));
    }

    @GetMapping("/eu")
    public UsuarioResponse eu(Authentication authentication) {
        Usuario u = repository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
        return UsuarioResponse.de(u);
    }
}