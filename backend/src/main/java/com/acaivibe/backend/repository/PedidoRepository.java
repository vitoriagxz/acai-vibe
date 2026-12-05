package com.acaivibe.backend.repository;

import com.acaivibe.backend.model.Pedido;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {

    List<Pedido> findAllByOrderByCriadoEmDesc();

    List<Pedido> findByEmailClienteOrderByCriadoEmDesc(String emailCliente);
}