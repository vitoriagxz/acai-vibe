package com.acaivibe.backend.service;

import com.acaivibe.backend.dto.PedidoDetalhe;
import com.acaivibe.backend.dto.PedidoRequest;
import com.acaivibe.backend.model.Pedido;
import com.acaivibe.backend.model.StatusPedido;
import com.acaivibe.backend.repository.PedidoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Service
public class PedidoService {

    private static final Set<String> VALIDOS =
            Set.of("po", "gran", "leite", "ban", "gra", "mor", "kiwi", "pac", "mm");
    private static final int GRATIS = 3;
    private static final BigDecimal EXTRA = new BigDecimal("2");

    private final PedidoRepository repository;

    public PedidoService(PedidoRepository repository) {
        this.repository = repository;
    }

    public Pedido criar(PedidoRequest r, String emailCliente) {
        List<String> acomp = r.acompanhamentos().stream().distinct().toList();
        if (!VALIDOS.containsAll(acomp)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Acompanhamento inválido");
        }

        int extras = Math.max(0, acomp.size() - GRATIS);
        BigDecimal total = r.tamanho().getPreco().add(EXTRA.multiply(BigDecimal.valueOf(extras)));

        Pedido p = new Pedido();
        p.setEmailCliente(emailCliente);
        p.setNome(r.nome());
        p.setCep(r.cep());
        p.setRua(r.rua());
        p.setNumero(r.numero());
        p.setBairro(r.bairro());
        p.setCidade(r.cidade());
        p.setComplemento(r.complemento());
        p.setReferencia(r.referencia());
        p.setTamanho(r.tamanho());
        p.setAcompanhamentos(new ArrayList<>(acomp));
        p.setPagamento(r.pagamento());
        p.setTroco(r.troco());
        p.setObservacoes(r.observacoes());
        p.setTotal(total);
        return repository.save(p);
    }

    @Transactional(readOnly = true)
    public List<PedidoDetalhe> listar() {
        return repository.findAllByOrderByCriadoEmDesc().stream().map(PedidoDetalhe::de).toList();
    }

    @Transactional(readOnly = true)
    public List<PedidoDetalhe> listarDoCliente(String email) {
        return repository.findByEmailClienteOrderByCriadoEmDesc(email).stream().map(PedidoDetalhe::de).toList();
    }

    @Transactional
    public PedidoDetalhe atualizarStatus(Long id, StatusPedido status) {
        Pedido p = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido não encontrado"));
        p.setStatus(status);
        return PedidoDetalhe.de(repository.save(p));
    }
}