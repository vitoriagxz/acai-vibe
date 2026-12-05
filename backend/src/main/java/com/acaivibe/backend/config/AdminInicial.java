package com.acaivibe.backend.config;

import com.acaivibe.backend.model.Perfil;
import com.acaivibe.backend.model.Usuario;
import com.acaivibe.backend.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminInicial implements CommandLineRunner {

    private final UsuarioRepository repository;
    private final PasswordEncoder encoder;
    private final String email;
    private final String senha;

    public AdminInicial(UsuarioRepository repository, PasswordEncoder encoder,
                        @Value("${admin.email}") String email,
                        @Value("${admin.senha}") String senha) {
        this.repository = repository;
        this.encoder = encoder;
        this.email = email;
        this.senha = senha;
    }

    @Override
    public void run(String... args) {
        if (!repository.existsByEmail(email)) {
            Usuario admin = new Usuario();
            admin.setNome("Administrador");
            admin.setEmail(email);
            admin.setSenhaHash(encoder.encode(senha));
            admin.setPerfil(Perfil.ADMIN);
            repository.save(admin);
        }
    }
}