package com.acaivibe.backend.dto;

import com.acaivibe.backend.model.Pedido;
import com.acaivibe.backend.model.StatusPedido;
import com.acaivibe.backend.model.Tamanho;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record PedidoDetalhe(
        Long id, String nome, String cep, String rua, String numero, String bairro,
        String cidade, String complemento, String referencia, Tamanho tamanho,
        List<String> acompanhamentos, String pagamento, String troco,
        String observacoes, BigDecimal total, StatusPedido status, LocalDateTime criadoEm) {

    public static PedidoDetalhe de(Pedido p) {
        return new PedidoDetalhe(p.getId(), p.getNome(), p.getCep(), p.getRua(), p.getNumero(),
                p.getBairro(), p.getCidade(), p.getComplemento(), p.getReferencia(),
                p.getTamanho(), List.copyOf(p.getAcompanhamentos()), p.getPagamento(),
                p.getTroco(), p.getObservacoes(), p.getTotal(), p.getStatus(), p.getCriadoEm());
    }
}