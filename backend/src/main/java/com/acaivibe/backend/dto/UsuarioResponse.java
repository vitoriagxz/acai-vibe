package com.acaivibe.backend.dto;

import com.acaivibe.backend.model.Perfil;
import com.acaivibe.backend.model.Usuario;

public record UsuarioResponse(Long id, String nome, Integer idade, String email, Perfil perfil) {

    public static UsuarioResponse de(Usuario u) {
        return new UsuarioResponse(u.getId(), u.getNome(), u.getIdade(), u.getEmail(), u.getPerfil());
    }
}